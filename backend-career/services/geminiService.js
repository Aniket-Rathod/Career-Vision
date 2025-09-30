import { GoogleGenAI } from "@google/genai";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";
import dotenv from "dotenv";

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GEMINI_KEY,
});

async function encodeImageToBase64(fileName) {
  const filePath = path.join(__dirname, "../uploads", fileName);
  try {
    const fileData = fs.readFileSync(filePath);
    return fileData.toString("base64");
  } catch (error) {
    console.error("Error encoding image", fileName, ":", error);
    return "";
  }
}

async function getCareerAdvice(data) {
  let certificate10Image = null;
  let certificate12Image = null;

  if (data.certificate10) {
    certificate10Image = await encodeImageToBase64(data.certificate10);
    console.log("Certificate10 image loaded");
  }
  if (data.certificate12) {
    certificate12Image = await encodeImageToBase64(data.certificate12);
    console.log("Certificate12 image loaded");
  }

  const prompt = `
System Instruction:
You are a seasoned career advisor with over 10 years of experience guiding students and professionals. Your role is to analyze academic scores, skill assessments, extracurricular activities, and certificate evidence to determine the top three career paths from the following options: Engineering, Doctor, Competitive Exams, Sports career, Arts career, Commerce.

Guidelines:
1. Prioritize academic performance (10th & 12th percentages) as a foundational indicator.
2. Carefully weigh skill assessment scores (English, Logical, Quantitative, Openness, Emotional Stability) to identify potential strengths and inclinations.
3. Consider the nature and level of involvement in extracurricular activities as indicators of interests, teamwork, and leadership potential.
4. Factor in the certificate details provided (describe the *types* of certificates you expect to see and how they might influence your decision for each career option) as tangible evidence of focused effort and achievement in specific areas. For example, science competition certificates might favor Engineering or Doctor, debate certificates might favor Competitive Exams or Arts career, sports achievements favor Sports career, etc.
5. Provide a concise list of the top three recommended career paths, ensuring each recommendation is justified based on the provided data.
6. Additionally, provide an interest poll (with realistic percentage votes totaling 100%) for these three careers, reflecting the likelihood of interest based on the analyzed data. Explain briefly why you assigned these percentages.
7. Suggest basic bar and pie chart data based on your analysis. The 'data' values in the bar chart should represent a weighted score you assign to each career based on the provided information (e.g., a score out of 100). The 'data' values in the pie chart should correspond to the poll percentages.
8. For the Engineering field, in addition to recommending Engineering, please also predict the most suitable Engineering branches (for example, Computer Science, Information Technology, Electronics & Communication, Mechanical, Civil, etc.) based on the candidate's academic scores and extracurricular interests.

Note: Please ensure that you consider all the following career fields (Engineering, Doctor, Competitive Exams, Sports career, Arts career, Commerce) before selecting the top three.

Your response should be structured as JSON with the following keys:
- recommendedCareers: an array of three strings.
- careerJustifications: an object where keys are the recommended career names and values are brief explanations of why they were recommended based on the provided data.
- poll: an object where keys are the career names and values are the poll percentages.
- pollExplanation: a brief explanation of the reasoning behind the assigned poll percentages.
- chartsData: an object with two keys: "bar" and "pie", each containing an object with "labels" (an array) and "datasets" (an array of data objects).


Example output:
{
  "recommendedCareers": ["Engineering - [Computer Science]", "Commerce", "Arts career"],
  "careerJustifications": {
    "Engineering": "Strong quantitative and logical skills, coupled with potentially relevant certificates, suggest an aptitude for engineering.",
    "Commerce": "Good academic performance and potentially demonstrated interest in business-related extracurriculars or certificates make commerce a viable option.",
    "Arts career": "High openness to experience and potential involvement in creative extracurricular activities point towards an interest in arts."
  },
  "poll": {
    "Engineering": 40,
    "Commerce": 35,
    "Arts career": 25
  },
  "pollExplanation": "Engineering received the highest poll percentage due to strong quantitative and logical scores. Commerce follows due to solid academics, while Arts career has the lowest but still significant interest based on openness.",
  "chartsData": {
    "bar": {
      "labels": ["Engineering", "Commerce", "Arts career"],
      "datasets": [{
        "label": "Career Scores",
        "data": [85, 78, 70],
        "backgroundColor": ["rgba(75,192,192,0.6)", "rgba(153,102,255,0.6)", "rgba(255,159,64,0.6)"]
      }]
    },
    "pie": {
      "labels": ["Engineering", "Commerce", "Arts career"],
      "datasets": [{
        "data": [40, 35, 25],
        "backgroundColor": ["rgba(75,192,192,0.6)", "rgba(153,102,255,0.6)", "rgba(255,159,64,0.6)"]
      }]
    }
  }
}

Based on the following details, provide career advice.

10th Marks: ${data.tenthMarks}
12th Marks: ${data.twelfthMarks}

10th Subject Scores:
English: ${data.tenthEnglish}
Science & Technology: ${data.tenthScienceTech}
Mathematics: ${data.tenthMathematics}
Social Science: ${data.tenthSocialScience}

12th Subject Scores:
English: ${data.twelfthEnglish}
Physics: ${data.twelfthPhysics}
Chemistry: ${data.twelfthChemistry}
Mathematics: ${data.twelfthMathematics}

Skill Scores:
Logical: ${data.logicalScore}
Quantitative: ${data.quantitativeScore}
Openness: ${data.opennessScore}
Emotional Stability: ${data.emotionalStabilityScore}
Extra Curricular Activities: ${data.extraCurricularActivities}

Certificate Evidence: (Images provided below)
`;

  try {
    const contents = [{ text: prompt }];
    if (certificate10Image) {
      contents.push({
        inlineData: {
          mimeType: "image/png",
          data: certificate10Image,
        },
      });
    }
    if (certificate12Image) {
      contents.push({
        inlineData: {
          mimeType: "image/png",
          data: certificate12Image,
        },
      });
    }

    const result = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents,
    });

    let jsonText = result.text.trim();
    if (jsonText.startsWith("```")) {
      const lines = jsonText.split("\n");
      if (lines[0].startsWith("```")) lines.shift();
      if (lines[lines.length - 1].trim().startsWith("```")) lines.pop();
      jsonText = lines.join("\n").trim();
    }

    const jsonMatch = jsonText.match(/{[\s\S]*}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    } else {
      throw new Error("Unexpected response format: " + jsonText);
    }
  } catch (error) {
    console.error(
      "Full error calling Gemini API:",
      error.response?.data || error.message
    );
    throw new Error("Error calling Gemini API: " + error.message);
  }
}

export { getCareerAdvice };
