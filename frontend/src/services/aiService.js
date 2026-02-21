import axios from 'axios';

class AIService {
  constructor() {
    this.API_BASE_URL = process.env.REACT_APP_API_URL || '/api';
  }

  async chat(message, conversationHistory, currentDay, currentLesson, lessonContext) {
    try {
      const response = await axios.post(`${this.API_BASE_URL}/chat`, {
        message,
        conversationHistory,
        currentDay,
        currentLesson,
        lessonContext
      });
      return response.data;
    } catch (error) {
      console.error('Chat error:', error);
      throw error;
    }
  }

  async generateLessonIntro(day, lesson, lessonData) {
    try {
      const response = await axios.post(`${this.API_BASE_URL}/chat/lesson-intro`, {
        day,
        lesson,
        lessonData
      });
      return response.data.introduction;
    } catch (error) {
      console.error('Lesson intro error:', error);
      return `Welcome to ${lessonData?.title || 'this lesson'}! Let's dive in and learn something amazing today.`;
    }
  }

  async explainCode(code, language, specificQuestion = null) {
    try {
      const response = await axios.post(`${this.API_BASE_URL}/chat/explain-code`, {
        code,
        language,
        specificQuestion
      });
      return response.data.explanation;
    } catch (error) {
      console.error('Explain code error:', error);
      throw error;
    }
  }

  async getDebugHelp(code, error, language) {
    try {
      const response = await axios.post(`${this.API_BASE_URL}/chat/debug-help`, {
        code,
        error,
        language
      });
      return response.data.help;
    } catch (err) {
      console.error('Debug help error:', err);
      throw err;
    }
  }

  async getExerciseHint(exerciseText, hintsUsed = [], studentCode = '', lessonTitle = '', requestType = 'hint') {
    try {
      const response = await axios.post(`${this.API_BASE_URL}/chat/exercise-hint`, {
        exerciseText,
        hintsUsed,
        studentCode,
        lessonTitle,
        requestType
      });
      return response.data.hint;
    } catch (err) {
      console.error('Exercise hint error:', err);
      throw err;
    }
  }

  async explainObjective(objectiveText, lessonContext = '') {
    try {
      const response = await axios.post(`${this.API_BASE_URL}/chat/explain-objective`, {
        objectiveText,
        lessonContext
      });
      return response.data.explanation;
    } catch (error) {
      console.error('Explain objective error:', error);
      throw error;
    }
  }

  async getExerciseFeedback(code, exerciseText, requirements = [], solutionCode = '') {
    try {
      const response = await axios.post(`${this.API_BASE_URL}/chat/exercise-feedback`, {
        code,
        exerciseText,
        requirements,
        solutionCode
      });
      return response.data.feedback;
    } catch (err) {
      console.error('Exercise feedback error:', err);
      throw err;
    }
  }
}

export default new AIService();
