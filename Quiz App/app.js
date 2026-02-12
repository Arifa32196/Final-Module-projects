// Store Firebase configuration values.
var firebaseConfig = {
  // API key for the Firebase project.
  apiKey: "AIzaSyBF4iSVQqXYCqHagTdedDvoQ2MsbwfYPK8",
  // Auth domain for the Firebase project.
  authDomain: "quiz-app-fpm.firebaseapp.com",
  // Project ID for the Firebase project.
  projectId: "quiz-app-fpm",
  // Storage bucket for the Firebase project.
  storageBucket: "quiz-app-fpm.firebasestorage.app",
  // Sender ID for Firebase messaging.
  messagingSenderId: "206799575527",
  // App ID for the Firebase project.
  appId: "1:206799575527:web:1792289c660837ec5cc542",
  // Measurement ID (not used directly here).
  measurementId: "G-JT9CS3JFSN"
};

// Initialize Firebase with the config.
firebase.initializeApp(firebaseConfig);
// Get the Firebase Auth service.
var auth = firebase.auth();

// Define frontend development quiz questions.
var questions = [
  // Question 1.
  {
    // The question text.
    question: "1.Which accounting principle states that a business is a separate entity from its owners?",
    // The answer options.
    options: [
      "Entity Concept",
      "Money Measurement Concept",
      "Going Concern Concept",
      "Matching Concept"
    ],
    // The correct answer.
    answer: "Entity Concept"
  },
  // Question 2.
  {
    // The question text.
    question: "2.Under the Companies Act, what is the minimum number of members required to form a Public Company?",
    // The answer options.
    options: ["7", "2", "10", "50"],
    // The correct answer.
    answer: "7"
  },
  // Question 3.
  {
    // The question text.
    question: "3.In the context of IT and Risk, which of the following is considered an 'Input Control'?",
    // The answer options.
    options: ["Iventory Reporting", "System Firewalls", "Data Validation", "Backup Power Supply"],
    // The correct answer.
    answer: "Data validation"
  },
  // Question 4.
  {
    // The question text.
    question: "4.Which type of tax is levied on the value added at each stage of the supply chain?",
    // The answer options.
    options: ["GST/VAT", "Income Tax", "Wealth Tax", "Stamp Duty"],
    // The correct answer.
    answer: "GST/VAT"
  },
  // Question 5.
  {
    // The question text.
    question: "5.When a company issues shares at a price higher than the face value, the excess amount is credited to which account?",
    // The answer options.
    options: ["General Reserve", "Capital Redemption Reserve", "Profit and loss Account", "Security Premium Account"],
    // The correct answer.
    answer: "Security Premium Account"
  },
  // Question 6.
  {
    // The question text.
    question: "6.Which document defines the relationship of a company with the outside world?",
    // The answer options.
    options: ["Partnership Deed", "Prospectus", "Articles of Association", "Memorandum of Association"],
    // The correct answer.
    answer: "Memorandum of Association"
  },
  // Question 7.
  {
    // The question text.
    question: "7.What is the primary risk associated with a 'Single Point of Failure' in a data system?",
    // The answer options.
    options: ["Data Redundancy", "Increased Data Entry Speed", "System Availibility", "Improve Data Accuracy"],
    // The correct answer.
    answer: "System Availibility"
  },
  // Question 8.
  {
    // The question text.
    question: "8.A 'T-shaped' account is a fundamental representation of which accounting system?",
    // The answer options.
    options: [
      "Single entry System",
      "Double Entry System",
      "Management Accounting only",
      "Cash Basis Accounting only"
    ],
    // The correct answer.
    answer: "9.Double Entry System"
  },
  // Question 9.
  {
    // The question text.
    question: "10.Which component of an information system is responsible for performing calculations and processing data?",
    // The answer options.
    options: ["Data Bus", "Storage Devices", "Central Processing unit(CPU)", "Output Devices"],
    // The correct answer.
    answer: "Central Processing unit(CPU)"
  },
  // Question 10.
  {
    // The question text.
    question: "If a company fails to pay the minimum dividend on Cumulative Preference Shares, what happens to that dividend?",
    // The answer options.
    options: ["The shareholders can sue for immediate payment.", "It is Lost Forever", "It accumulates as arears and must be paid in future years", "It is converted into Equility Shares automatically"],
    // The correct answer.
    answer: "It accumulates as arears and must be paid in future years"
  }
];

// Find the closest ancestor that has a given attribute.
function closestWithAttr(element, attrName) {
  // Walk up the DOM tree.
  while (element && element !== document) {
    // Check if the element has the attribute.
    if (element.getAttribute && element.getAttribute(attrName) !== null) {
      // Return the matching element.
      return element;
    }
    // Move to the parent element.
    element = element.parentNode;
  }
  // Return null if nothing matched.
  return null;
}

// Find the closest ancestor that has a given class.
function closestWithClass(element, className) {
  // Walk up the DOM tree.
  while (element && element !== document) {
    // Check if the element has the class.
    if (element.classList && element.classList.contains(className)) {
      // Return the matching element.
      return element;
    }
    // Move to the parent element.
    element = element.parentNode;
  }
  // Return null if nothing matched.
  return null;
}

// Create an array filled with null values.
function createNullArray(length) {
  // Create a new array.
  var arr = [];
  // Fill it with null values.
  for (var i = 0; i < length; i += 1) {
    // Push a null placeholder.
    arr.push(null);
  }
  // Return the filled array.
  return arr;
}

// Wait until the HTML document has fully loaded.
document.addEventListener("DOMContentLoaded", function () {
  // Get the CTA wrapper element that contains the login/signup links.
  var ctaWrap = document.querySelector(".cta-wrap");
  // If the CTA wrapper exists, attach click handling.
  if (ctaWrap) {
    // Listen for clicks within the CTA wrapper.
    ctaWrap.addEventListener("click", function (event) {
      // Find the closest clickable CTA link that should hide the wrapper.
      var link = closestWithAttr(event.target, "data-hide-cta");
      // Stop if the click was not on a CTA link.
      if (!link) {
        // Exit early when nothing should happen.
        return;
      }
      // Hide the CTA wrapper after a CTA link is clicked.
      ctaWrap.style.display = "none";
    });
  }

  // Get the signup and login forms, if present on the page.
  var signupForm = document.getElementById("signup-form");
  // Get the login form, if present on the page.
  var loginForm = document.getElementById("login-form");

  // Handle signup form submission.
  if (signupForm) {
    // Attach submit handler to the signup form.
    signupForm.addEventListener("submit", function (event) {
      // Prevent the browser from reloading the page.
      event.preventDefault();
      // Read the email value.
      var email = signupForm.querySelector("input[name='email']").value.trim();
      // Read the password value.
      var password = signupForm.querySelector("input[name='password']").value;

      // Create the user with Firebase Auth.
      auth
        .createUserWithEmailAndPassword(email, password)
        .then(function () {
          // Redirect to the quiz page after signup.
          window.location.href = "ques.html";
        })
        .catch(function (error) {
          // Show any Firebase error messages.
          alert(error.message);
        });
    });
  }

  // Handle login form submission.
  if (loginForm) {
    // Attach submit handler to the login form.
    loginForm.addEventListener("submit", function (event) {
      // Prevent the browser from reloading the page.
      event.preventDefault();
      // Read the email value.
      var emailLogin = loginForm.querySelector("input[name='email']").value.trim();
      // Read the password value.
      var passwordLogin = loginForm.querySelector("input[name='password']").value;

      // Sign in the user with Firebase Auth.
      auth
        .signInWithEmailAndPassword(emailLogin, passwordLogin)
        .then(function () {
          // Redirect to the quiz page after login.
          window.location.href = "ques.html";
        })
        .catch(function (error) {
          // Show any Firebase error messages.
          alert(error.message);
        });
    });
  }

  // Render quiz if on the quiz page.
  var questionEl = document.getElementById("quiz-question");
  // Get the options container.
  var optionsEl = document.getElementById("quiz-options");
  // Get the Next button.
  var nextBtn = document.getElementById("quiz-next");
  // Get the Check Answer button.
  var checkBtn = document.getElementById("quiz-check");
  // Get the hint element.
  var hintEl = document.getElementById("quiz-hint");
  // Get the progress pill element.
  var pillEl = document.querySelector(".quiz-pill");
  // Get the action row element.
  var actionsEl = document.querySelector(".quiz-actions");

  // Only run quiz logic if quiz elements exist.
  if (questionEl && optionsEl && nextBtn && checkBtn) {
    // Track the current question index.
    var currentIndex = 0;
    // Store answers per question.
    var answers = createNullArray(questions.length);
    // Track whether the options are locked.
    var locked = false;

    // Render the current question and options.
    var renderQuestion = function () {
      // Get the current question data.
      var current = questions[currentIndex];
      // Set the question text.
      questionEl.textContent = current.question;
      // Clear existing options.
      optionsEl.innerHTML = "";
      // Unlock options for this question.
      locked = false;

      // Loop through each option.
      for (var i = 0; i < current.options.length; i += 1) {
        // Get the option text.
        var option = current.options[i];
        // Create a label wrapper.
        var label = document.createElement("label");
        // Apply the option class.
        label.className = "quiz-option";

        // Create the radio input.
        var input = document.createElement("input");
        // Set the input type.
        input.type = "radio";
        // Set the input name.
        input.name = "quiz-option";
        // Set the input value.
        input.value = option;
        // Restore the checked state if already answered.
        input.checked = answers[currentIndex] === option;

        // Create the text span.
        var span = document.createElement("span");
        // Set the span text.
        span.textContent = option;

        // Append input and span to label.
        label.appendChild(input);
        // Append the text span.
        label.appendChild(span);
        // Append the label to the options container.
        optionsEl.appendChild(label);
      }

      // Update the progress pill.
      if (pillEl) {
        // Set the progress text.
        pillEl.textContent = "Question " + (currentIndex + 1) + " of " + questions.length;
      }

      // Set the next button label.
      nextBtn.textContent =
        currentIndex === questions.length - 1 ? "Finish" : "Next";
      // Update the hint text.
      if (hintEl) {
        // Set the hint text based on position.
        hintEl.textContent =
          currentIndex === questions.length - 1
            ? "Submit your final answer."
            : "Choose the best answer.";
        // Remove the error style.
        hintEl.classList.remove("error");
      }

      // Enable the Check Answer button.
      checkBtn.disabled = false;
    };

    // Track option selection changes.
    optionsEl.addEventListener("change", function (event) {
      // Do nothing if the options are locked.
      if (locked) {
        // Exit early when locked.
        return;
      }
      // Ensure the target is a radio input.
      if (event.target && event.target.matches && event.target.matches("input[type='radio']")) {
        // Store the selected answer.
        answers[currentIndex] = event.target.value;
        // Clear any error state on the hint.
        if (hintEl) {
          // Remove the error class.
          hintEl.classList.remove("error");
        }
      }
    });

    // Check the selected answer for correctness.
    checkBtn.addEventListener("click", function () {
      // Require a selection before checking.
      if (!answers[currentIndex]) {
        // Show error if nothing is selected.
        if (hintEl) {
          // Set the error message.
          hintEl.textContent = "Please select an answer to continue.";
          // Add the error class.
          hintEl.classList.add("error");
        }
        // Stop further processing.
        return;
      }

      // Get the selected answer.
      var selected = answers[currentIndex];
      // Get the correct answer.
      var correct = questions[currentIndex].answer;
      // Collect all option labels.
      var optionLabels = optionsEl.querySelectorAll(".quiz-option");
      // Remove previous correctness classes.
      for (var j = 0; j < optionLabels.length; j += 1) {
        // Remove correct and wrong classes.
        optionLabels[j].classList.remove("is-correct", "is-wrong");
      }

      // Find the checked radio input.
      var selectedInput = optionsEl.querySelector("input[type='radio']:checked");
      // Find the label for the selected input.
      var selectedLabel = selectedInput ? closestWithClass(selectedInput, "quiz-option") : null;

      // Apply feedback to the selected option.
      if (selectedLabel) {
        // Check if the answer is correct.
        if (selected === correct) {
          // Mark the option as correct.
          selectedLabel.classList.add("is-correct");
          // Update the hint text.
          if (hintEl) {
            // Show correct feedback.
            hintEl.textContent = "Correct answer.";
            // Remove the error class.
            hintEl.classList.remove("error");
          }
        } else {
          // Mark the option as wrong.
          selectedLabel.classList.add("is-wrong");
          // Update the hint text.
          if (hintEl) {
            // Show wrong feedback.
            hintEl.textContent = "Wrong answer.";
            // Add the error class.
            hintEl.classList.add("error");
          }
        }
      }

      // Disable all radio inputs after checking.
      var inputs = optionsEl.querySelectorAll("input[type='radio']");
      // Loop through inputs to disable them.
      for (var k = 0; k < inputs.length; k += 1) {
        // Disable the input.
        inputs[k].disabled = true;
      }
      // Lock the options until next question.
      locked = true;
      // Disable the Check Answer button.
      checkBtn.disabled = true;
    });

    // Move to the next question or finish the quiz.
    nextBtn.addEventListener("click", function () {
      // Require a selection before continuing.
      if (!answers[currentIndex]) {
        // Show error if nothing is selected.
        if (hintEl) {
          // Set the error message.
          hintEl.textContent = "Please select an answer to continue.";
          // Add the error class.
          hintEl.classList.add("error");
        }
        // Stop further processing.
        return;
      }

      // Clear any error state on the hint.
      if (hintEl) {
        // Remove the error class.
        hintEl.classList.remove("error");
      }

      // Move to the next question if any remain.
      if (currentIndex < questions.length - 1) {
        // Increment the index.
        currentIndex += 1;
        // Render the next question.
        renderQuestion();
      } else {
        // Calculate the total score.
        var score = 0;
        // Sum correct answers.
        for (var m = 0; m < answers.length; m += 1) {
          // Add to score when correct.
          if (answers[m] === questions[m].answer) {
            // Increment score.
            score += 1;
          }
        }

        // Show completion message.
        questionEl.textContent = "Quiz Complete";
        // Clear options UI.
        optionsEl.innerHTML = "";
        // Update the pill text.
        if (pillEl) {
          // Mark as finished.
          pillEl.textContent = "Finished";
        }
        // Show the score in the hint.
        if (hintEl) {
          // Set the score text.
          hintEl.textContent = "You scored " + score + " out of " + questions.length + ".";
        }
        // Disable the Next button.
        nextBtn.disabled = true;

        // Create the Restart button.
        var restartBtn = document.createElement("button");
        // Set restart button class.
        restartBtn.className = "quiz-btn quiz-restart";
        // Set restart button type.
        restartBtn.type = "button";
        // Set restart button text.
        restartBtn.textContent = "Restart";
        // Handle restart click.
        restartBtn.addEventListener("click", function () {
          // Reset the index to the first question.
          currentIndex = 0;
          // Clear stored answers.
          answers = createNullArray(questions.length);
          // Enable the Next button.
          nextBtn.disabled = false;
          // Show the Next button again.
          nextBtn.style.display = "";
          // Remove the restart button.
          if (restartBtn.parentNode) {
            // Remove from DOM.
            restartBtn.parentNode.removeChild(restartBtn);
          }
          // Render the first question.
          renderQuestion();
        });

        // Place the Restart button.
        if (actionsEl) {
          // Hide the Next button.
          nextBtn.style.display = "none";
          // Append restart to the actions row.
          actionsEl.appendChild(restartBtn);
        } else {
          // Append restart to the options area.
          optionsEl.appendChild(restartBtn);
        }
      }
    });

    // Render the first question.
    renderQuestion();
  }
});
