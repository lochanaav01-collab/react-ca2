import axios from "axios";

const BASE_URL = "https://t4e-testserver.onrender.com/api";

const getToken = async () => {
    try {
      const response = await axios.post(`${BASE_URL}/public/token`, {
        studentId: "E0423013",  
        password: "702549",
        set: "setB"   
      });
  
      return response.data;
    } catch (error) {
      console.error("Token Error:", error);
      throw error;
    }
  };


export const fetchActivities = async () => {
  try {
    const { token, dataUrl } = await getToken();

    const response = await axios.get(`${BASE_URL}${dataUrl}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const rawData = response.data.data.activities || [];

    const cleanedData = rawData.map((item, index) => ({
      activityId: item.activityId || index,
      name: item.name || "Unknown",
      steps: Number(item.steps) || 0,
      caloriesBurned: Number(item.caloriesBurned) || 0,
      workoutMinutes: Number(item.workoutMinutes) || 0,
      goalAchieved: Boolean(item.goalAchieved),
      date: item.date || "N/A"
    }));
    return cleanedData;

  } catch (error) {
    console.error("Data Fetch Error:", error);
    throw error;
  }
};