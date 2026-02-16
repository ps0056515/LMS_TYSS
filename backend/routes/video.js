const express = require('express');
const router = express.Router();
const axios = require('axios');

const DID_API_BASE = 'https://api.d-id.com';

/**
 * POST /api/video/generate - Generate AI avatar video via D-ID
 */
router.post('/video/generate', async (req, res) => {
  try {
    const { script, voice = 'en-US-JennyNeural', presenterImage } = req.body;
    const didApiKey = process.env.DID_API_KEY;

    if (!didApiKey) {
      return res.status(500).json({
        success: false,
        error: 'D-ID API key not configured. Add DID_API_KEY to .env'
      });
    }

    if (!script) {
      return res.status(400).json({ success: false, error: 'Script is required' });
    }

    // Default presenter image if none provided (D-ID requires a source)
    const sourceUrl = presenterImage || 'https://create-images-results.d-id.com/DefaultPresenters/Sarah_f/image.jpeg';

    const payload = {
      script: {
        type: 'text',
        input: script,
        provider: {
          type: 'microsoft',
          voice_id: voice
        }
      },
      source_url: sourceUrl,
      config: {
        fluent: true,
        pad_audio: 0.0,
        stitch: true
      }
    };

    const response = await axios.post(`${DID_API_BASE}/talks`, payload, {
      headers: {
        'Authorization': `Basic ${Buffer.from(`${didApiKey}:`).toString('base64')}`,
        'Content-Type': 'application/json'
      }
    });

    res.json({
      success: true,
      talkId: response.data?.id,
      message: 'Video generation started',
      data: response.data
    });
  } catch (error) {
    console.error('Video generate error:', error.response?.data || error);
    res.status(error.response?.status || 500).json({
      success: false,
      error: error.response?.data?.message || error.message || 'Failed to generate video'
    });
  }
});

/**
 * GET /api/video/status/:talkId - Check video generation status
 */
router.get('/video/status/:talkId', async (req, res) => {
  try {
    const { talkId } = req.params;
    const didApiKey = process.env.DID_API_KEY;

    if (!didApiKey) {
      return res.status(500).json({
        success: false,
        error: 'D-ID API key not configured'
      });
    }

    const response = await axios.get(`${DID_API_BASE}/talks/${talkId}`, {
      headers: {
        'Authorization': `Basic ${Buffer.from(`${didApiKey}:`).toString('base64')}`
      }
    });

    const data = response.data;
    const status = data.status; // 'created' | 'started' | 'done' | 'error'
    const videoUrl = data.result?.url || null;

    res.json({
      success: status !== 'error',
      status,
      videoUrl,
      data
    });
  } catch (error) {
    console.error('Video status error:', error.response?.data || error);
    res.status(error.response?.status || 500).json({
      success: false,
      status: 'error',
      error: error.response?.data?.message || error.message || 'Failed to get video status'
    });
  }
});

/**
 * POST /api/video/lesson-video - Generate video for lesson introduction
 */
router.post('/video/lesson-video', async (req, res) => {
  try {
    const { day, lesson, lessonData, aiScript } = req.body;

    const script = aiScript || (lessonData?.title
      ? `Welcome to ${lessonData.title}. ${lessonData.description || ''}`
      : 'Welcome to this lesson!');

    const didApiKey = process.env.DID_API_KEY;
    if (!didApiKey) {
      return res.status(500).json({
        success: false,
        error: 'D-ID API key not configured'
      });
    }

    const sourceUrl = 'https://create-images-results.d-id.com/DefaultPresenters/Sarah_f/image.jpeg';

    const payload = {
      script: {
        type: 'text',
        input: script,
        provider: { type: 'microsoft', voice_id: 'en-US-JennyNeural' }
      },
      source_url: sourceUrl,
      config: { fluent: true, pad_audio: 0.0, stitch: true }
    };

    const apiResponse = await axios.post(`${DID_API_BASE}/talks`, payload, {
      headers: {
        'Authorization': `Basic ${Buffer.from(`${didApiKey}:`).toString('base64')}`,
        'Content-Type': 'application/json'
      }
    });

    res.json({
      success: true,
      talkId: apiResponse.data?.id,
      message: 'Lesson video generation started',
      day,
      lesson
    });
  } catch (error) {
    console.error('Lesson video error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to generate lesson video'
    });
  }
});

module.exports = router;
