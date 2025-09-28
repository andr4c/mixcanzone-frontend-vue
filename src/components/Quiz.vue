<script>
import axios from "axios";
import { RouterLink } from "vue-router";
import { toRaw } from "vue";
import router from "@/router";
import { jwtDecode } from "jwt-decode";

export default {
  components: { RouterLink },
  data() {
    return {
      quiz: null,
      userAnswers: [],
      answersMap: {},
      quizCompleted: false,
    };
  },
  created() {
    this.fetchQuizData();
  },
  methods: {
    async fetchQuizData() {
      try {
        const response = await axios.get("/api/user/quiz/1");
        const quizData = response.data;

        if (quizData && Array.isArray(quizData.questions)) {
          this.quiz = {
            questions: quizData.questions.map((question) => {
              return {
                id: question.id,
                question: question.question,
                answers: question.answers.map((answer) => {
                  return {
                    id: answer.id,
                    choice: answer.choice,
                    answer: answer.answer,
                  };
                }),
              };
            }),
          };
        } else {
          console.error("Invalid quiz data received:", quizData);
        }
      } catch (error) {
        console.error("Error fetching quiz data:", error);
      }
    },

    submitQuiz() {
      this.quizCompleted = true;

      if (this.quizCompleted) {
        const storedToken = localStorage.getItem("token");
        const tokenDecoded = jwtDecode(storedToken);

        const username = tokenDecoded.sub;
        console.log("username", username);

        const maxOption = this.calculateScore();

        if (maxOption !== null) {
          const apiUrl = `/api/user/${username}/playlist/${maxOption}`;

          axios
            .post(apiUrl)
            .then((response) => {
              console.log("API request successful:", response.data);

              router.push("/playlist");
            })
            .catch((error) => {
              console.error("Error making API request:", error);
            });
        } else {
          console.warn("No valid maxOption. Cannot submit the quiz.");
        }
      } else {
        console.warn("Quiz is not completed. Cannot submit the quiz.");
      }
    },
    calculateScore() {
      const userAnswersArray = toRaw(this.userAnswers);

      const flattenedAnswers = userAnswersArray.flat();

      let counts = flattenedAnswers.reduce((acc, choice) => {
        acc[choice] = (acc[choice] || 0) + 1;
        return acc;
      }, {});

      let maxCount = 0;
      let maxOption = null;

      for (const option in counts) {
        if (counts[option] > maxCount) {
          maxCount = counts[option];
          maxOption = option;
        }
      }

      return maxOption;
    },
  },
};
</script>

<template>
  <div class="quiz-container">
    <h1>Multiple Choice Quiz</h1>
    <hr />
    <form @submit.prevent="submitQuiz" ref="quizForm">
      <div class="d-flex">
        <div
          class="question"
          v-for="(question, index) in quiz && quiz.questions"
          :key="index"
        >
          <p>{{ index + 1 }}. {{ question.question }}</p>
          <div class="answers">
            <label v-for="answer in question.answers" :key="answer.id">
              <input
                type="radio"
                :name="`q${index + 1}`"
                :value="answer.choice"
                v-model="userAnswers[index]"
              />
              {{ answer.answer }}
            </label>
          </div>
        </div>
      </div>
      <button type="submit" class="submit-btn">Submit</button>
    </form>

    <div class="result" v-if="quizCompleted" id="result">
      Your score is {{ calculateScore() }}
    </div>
  </div>
</template>

<style>
body {
  font-family: Arial, sans-serif;
  font-size: 16px;
  background-color: aliceblue;
}
form {
  margin-top: 20px;
}
.quiz-container {
  width: 80%;
  margin: 0 auto;
}

h1 {
  text-align: center;
}

.question {
  width: 45%;
  margin-bottom: 20px;
  background-color: #fff;
  padding: 20px;
}
.question:nth-child(odd) {
  margin-right: 5%;
}
.question p {
  font-weight: bold;
}

.answers {
  margin-bottom: 20px;
}
.answers label:not(:first-child) {
  border-top: 1px solid #e0e0e0;
}

label {
  padding: 10px 0;
  display: block;
  margin-bottom: 10px;
}

input[type="radio"] {
  margin-right: 10px;
}

.submit-btn {
  display: block;
  margin: 20px auto;
  padding: 10px 20px;
  background-color: #4caf50;
  color: #fff;
  border: none;
  border-radius: 5px;
  font-size: 18px;
  cursor: pointer;
}

.result {
  font-weight: bold;
  font-size: 22px;
  margin-top: 20px;
  padding: 10px;
  background-color: #f2f2f2;
  border-radius: 5px;
  text-align: center;
}
.d-flex {
  display: flex;
}
</style>
