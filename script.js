
const form = document.getElementById("taskForm");
const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");
const counter = document.getElementById("counter");

// Recuperar tareas guardadas
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Guardar tareas
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Mostrar tareas
function renderTasks() {

    list.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        if (task.done) {
            li.classList.add("done");
        }

        const span = document.createElement("span");
        span.textContent = task.name;

        // Botón completar
        const complete = document.createElement("button");

        complete.textContent = task.done
            ? "Deshacer"
            : "Completar";

        complete.onclick = () => {

            tasks[index].done = !tasks[index].done;

            saveTasks();
            renderTasks();

        };

        // Botón eliminar
        const remove = document.createElement("button");

        remove.textContent = "Eliminar";
        remove.className = "delete";

        remove.onclick = () => {

            tasks.splice(index, 1);

            saveTasks();
            renderTasks();

        };

        li.append(span, complete, remove);

        list.appendChild(li);

    });

    // Contar tareas pendientes
    const pending = tasks.filter(task => !task.done).length;

    counter.textContent = "Tareas pendientes: " + pending;

}

// Agregar una nueva tarea
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = input.value.trim();

    if (!name) return;

    tasks.push({
        name: name,
        done: false
    });

    saveTasks();
    renderTasks();

    input.value = "";

});

// Mostrar tareas al iniciar
renderTasks();
