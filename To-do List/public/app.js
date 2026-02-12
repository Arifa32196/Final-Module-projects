// Keep all state in a simple object.
var state = {
  todos: [],
  filter: "all"
};

// Cache DOM elements for performance and clarity.
var inputEl = document.getElementById("todo-title");
// Cache the add button.
var addBtn = document.querySelector(".todo-input__add");
// Cache the list container.
var listEl = document.querySelector(".todo-list__items");
// Cache the filter buttons.
var filterBtns = document.querySelectorAll(".filter");
// Cache the clear completed button.
var clearBtn = document.querySelector(".todo-clear");
// Cache the count label.
var countEl = document.querySelector(".todo-count");

// Hold a database reference when Firebase is available.
var todosRef = typeof db !== "undefined" && db ? db.ref("todos") : null;

// Create a unique id using time and a random number.
function makeId() {
  // Return a string id.
  return String(Date.now()) + String(Math.floor(Math.random() * 100000));
}

// Add a new todo from the input.
function addTodo() {
  // Read and trim the input value.
  var text = inputEl.value.trim();
  // Stop if the input is empty.
  if (!text) {
    return;
  }

  // Save to Firebase when available.
  if (todosRef) {
    var newRef = todosRef.push();
    newRef
      .set({
        text: text,
        completed: false,
        createdAt: Date.now()
      })
      .catch(function (error) {
        console.error("Failed to add todo:", error);
      });
  } else {
    // Fallback to local state only.
    state.todos.push({ id: makeId(), text: text, completed: false });
    render();
  }

  // Clear the input field.
  inputEl.value = "";
}

// Toggle a todo's completed state by id.
function toggleTodo(id) {
  if (todosRef) {
    todosRef.child(id).transaction(
      function (current) {
        if (!current) {
          return current;
        }
        current.completed = !current.completed;
        return current;
      },
      function (error) {
        if (error) {
          console.error("Failed to toggle todo:", error);
        }
      }
    );
    return;
  }

  // Loop through todos to find the match.
  for (var i = 0; i < state.todos.length; i += 1) {
    // Check the id.
    if (state.todos[i].id === id) {
      // Flip the completed flag.
      state.todos[i].completed = !state.todos[i].completed;
      // Stop after toggling.
      break;
    }
  }
  // Re-render the list.
  render();
}

// Clear all completed todos.
function clearCompleted() {
  if (todosRef) {
    todosRef
      .once("value")
      .then(function (snapshot) {
        var updates = {};
        snapshot.forEach(function (child) {
          var todo = child.val();
          if (todo && todo.completed) {
            updates[child.key] = null;
          }
        });

        if (Object.keys(updates).length > 0) {
          return todosRef.update(updates);
        }
      })
      .catch(function (error) {
        console.error("Failed to clear completed todos:", error);
      });
    return;
  }

  // Build a new array with only active todos.
  var active = [];
  // Loop through current todos.
  for (var i = 0; i < state.todos.length; i += 1) {
    // Keep only those not completed.
    if (!state.todos[i].completed) {
      active.push(state.todos[i]);
    }
  }
  // Replace the list with active todos.
  state.todos = active;
  // Re-render the list.
  render();
}

// Set the active filter.
function setFilter(next) {
  // Update state.
  state.filter = next;
  // Update filter button styles.
  for (var i = 0; i < filterBtns.length; i += 1) {
    // Read this button's filter.
    var btnFilter = filterBtns[i].getAttribute("data-filter");
    // Toggle active class.
    if (btnFilter === next) {
      filterBtns[i].classList.add("is-active");
    } else {
      filterBtns[i].classList.remove("is-active");
    }
  }
  // Re-render the list.
  render();
}

// Sync local state from Firebase snapshot.
function syncFromSnapshot(snapshot) {
  var loaded = [];
  snapshot.forEach(function (child) {
    var todo = child.val() || {};
    loaded.push({
      id: child.key,
      text: todo.text || "",
      completed: !!todo.completed,
      createdAt: todo.createdAt || 0
    });
  });

  // Keep a stable order by creation time.
  loaded.sort(function (a, b) {
    return a.createdAt - b.createdAt;
  });

  state.todos = loaded;
  render();
}

// Render the list based on current state.
function render() {
  // Clear the list container.
  listEl.innerHTML = "";
  // Decide which todos are visible.
  var visible = [];
  // Loop through all todos.
  for (var i = 0; i < state.todos.length; i += 1) {
    // Read the current todo.
    var todo = state.todos[i];
    // Include based on filter.
    if (state.filter === "all") {
      visible.push(todo);
    } else if (state.filter === "active" && !todo.completed) {
      visible.push(todo);
    } else if (state.filter === "completed" && todo.completed) {
      visible.push(todo);
    }
  }
  // Build DOM items for visible todos.
  for (var j = 0; j < visible.length; j += 1) {
    // Create list item.
    var li = document.createElement("li");
    // Add class.
    li.className = "todo-item";
    // Create label.
    var label = document.createElement("label");
    // Add class to label.
    label.className = "todo-item__label";
    // Create checkbox.
    var checkbox = document.createElement("input");
    // Set checkbox type.
    checkbox.type = "checkbox";
    // Add class to checkbox.
    checkbox.className = "todo-item__check";
    // Set checked state.
    checkbox.checked = visible[j].completed;
    // Store id on checkbox.
    checkbox.setAttribute("data-id", visible[j].id);
    // Create text span.
    var span = document.createElement("span");
    // Add class to text.
    span.className = "todo-item__text";
    // Set text content.
    span.textContent = visible[j].text;
    // Append checkbox to label.
    label.appendChild(checkbox);
    // Append text to label.
    label.appendChild(span);
    // Append label to list item.
    li.appendChild(label);
    // Append list item to list.
    listEl.appendChild(li);
  }
  // Update the count.
  updateCount();
}

// Update the footer count.
function updateCount() {
  // Count active items.
  var remaining = 0;
  // Loop through todos.
  for (var i = 0; i < state.todos.length; i += 1) {
    // Count only those not completed.
    if (!state.todos[i].completed) {
      remaining += 1;
    }
  }
  // Build label text.
  var label = remaining === 1 ? "1 item left" : String(remaining) + " items left";
  // Set label.
  countEl.textContent = label;
}

// Handle click on add button.
addBtn.addEventListener("click", function () {
  // Add the todo.
  addTodo();
});

// Handle Enter key in input.
inputEl.addEventListener("keydown", function (event) {
  // Add on Enter key.
  if (event.key === "Enter") {
    addTodo();
  }
});

// Handle checkbox toggles with event delegation.
listEl.addEventListener("change", function (event) {
  // Only act on checkbox.
  if (event.target && event.target.classList.contains("todo-item__check")) {
    // Read id from data attribute.
    var id = event.target.getAttribute("data-id");
    // Toggle this todo.
    toggleTodo(id);
  }
});

// Bind filter buttons.
for (var i = 0; i < filterBtns.length; i += 1) {
  // Use closure for each button.
  filterBtns[i].addEventListener("click", function () {
    // Read filter from this button.
    var next = this.getAttribute("data-filter");
    // Set filter.
    setFilter(next);
  });
}

// Bind clear completed.
clearBtn.addEventListener("click", function () {
  // Clear completed todos.
  clearCompleted();
});

// Initial data load.
if (todosRef) {
  todosRef.on("value", syncFromSnapshot, function (error) {
    console.error("Failed to load todos:", error);
  });
}

// Initial render.
render();
