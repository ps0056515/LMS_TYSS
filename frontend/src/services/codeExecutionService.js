import axios from 'axios';

class CodeExecutionService {
  constructor() {
    this.API_BASE_URL = process.env.REACT_APP_API_URL || '/api';
  }

  async executeJava(code) {
    try {
      const response = await axios.post(`${this.API_BASE_URL}/execute/java`, {
        code
      });
      return response.data;
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || error.message,
        output: 'Failed to execute code'
      };
    }
  }

  async executeSQL(query) {
    try {
      const response = await axios.post(`${this.API_BASE_URL}/execute/sql`, {
        query
      });
      return response.data;
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || error.message
      };
    }
  }

  async gradeCode(code, language, testCases) {
    try {
      const response = await axios.post(`${this.API_BASE_URL}/execute/grade`, {
        code,
        language,
        testCases
      });
      return response.data;
    } catch (error) {
      return {
        success: false,
        passed: false,
        passedCount: 0,
        totalCount: testCases.length,
        results: []
      };
    }
  }

  async executeJavaScript(code) {
    try {
      const response = await axios.post(`${this.API_BASE_URL}/execute/javascript`, {
        code
      });
      return response.data;
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || error.message
      };
    }
  }

  async executePython(code) {
    try {
      const response = await axios.post(`${this.API_BASE_URL}/execute/python`, {
        code
      });
      return response.data;
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || error.message,
        output: 'Failed to execute code'
      };
    }
  }
}

export default new CodeExecutionService();
