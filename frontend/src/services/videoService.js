import axios from 'axios';

class VideoService {
  constructor() {
    this.API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
  }

  async generateVideo(script, voice = 'en-US-JennyNeural') {
    try {
      const response = await axios.post(`${this.API_BASE_URL}/video/generate`, {
        script,
        voice
      });
      return response.data.talkId;
    } catch (error) {
      console.error('Video generate error:', error);
      throw error;
    }
  }

  async checkVideoStatus(talkId) {
    try {
      const response = await axios.get(`${this.API_BASE_URL}/video/status/${talkId}`);
      return response.data;
    } catch (error) {
      console.error('Video status error:', error);
      throw error;
    }
  }

  async generateLessonVideo(day, lesson, lessonData, aiScript) {
    try {
      const response = await axios.post(`${this.API_BASE_URL}/video/lesson-video`, {
        day,
        lesson,
        lessonData,
        aiScript
      });
      return response.data.talkId;
    } catch (error) {
      console.error('Lesson video error:', error);
      throw error;
    }
  }

  async waitForVideo(talkId, maxAttempts = 30) {
    for (let i = 0; i < maxAttempts; i++) {
      const status = await this.checkVideoStatus(talkId);

      if (status.status === 'done') {
        return status.videoUrl;
      } else if (status.status === 'error') {
        throw new Error('Video generation failed');
      }

      await new Promise((resolve) => setTimeout(resolve, 2000));
    }

    throw new Error('Video generation timeout');
  }
}

export default new VideoService();
