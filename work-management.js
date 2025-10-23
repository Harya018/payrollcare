import { checkAuth } from './auth.js';
import { createNav } from './nav.js';
import { faker } from '@faker-js/faker';

document.addEventListener('DOMContentLoaded', () => {
    const user = checkAuth(); // Works for both roles
    if (!user) return;

    createNav(user.role);
    populateKanbanBoard();
    enableDragAndDrop();
});

function populateKanbanBoard() {
    const tasks = generateMockTasks(12);
    
    const lists = {
        todo: document.getElementById('todo-list'),
        inprogress: document.getElementById('inprogress-list'),
        done: document.getElementById('done-list'),
    };

    const counts = {
        todo: 0,
        inprogress: 0,
        done: 0,
    };

    tasks.forEach(task => {
        const taskCard = `
            <div class="task-card" draggable="true" data-task-id="${task.id}">
                <h4>${task.title}</h4>
                <p>${task.description}</p>
                <div class="task-footer">
                    <span class="task-priority priority-${task.priority.toLowerCase()}">${task.priority}</span>
                    <span>Due: ${task.dueDate}</span>
                </div>
            </div>
        `;
        lists[task.status].innerHTML += taskCard;
        counts[task.status]++;
    });

    document.getElementById('todo-count').textContent = counts.todo;
    document.getElementById('inprogress-count').textContent = counts.inprogress;
    document.getElementById('done-count').textContent = counts.done;
}

function generateMockTasks(count) {
    const tasks = [];
    const statuses = ['todo', 'inprogress', 'done'];
    const priorities = ['High', 'Medium', 'Low'];

    for (let i = 0; i < count; i++) {
        tasks.push({
            id: faker.string.uuid(),
            title: faker.hacker.phrase().replace(/^./, char => char.toUpperCase()),
            description: faker.lorem.sentence(),
            status: faker.helpers.arrayElement(statuses),
            priority: faker.helpers.arrayElement(priorities),
            dueDate: faker.date.soon({ days: 30 }).toLocaleDateString('en-US'),
        });
    }
    return tasks;
}

function enableDragAndDrop() {
    const taskCards = document.querySelectorAll('.task-card');
    const taskLists = document.querySelectorAll('.task-list');

    taskCards.forEach(card => {
        card.addEventListener('dragstart', () => {
            card.classList.add('dragging');
        });

        card.addEventListener('dragend', () => {
            card.classList.remove('dragging');
        });
    });

    taskLists.forEach(list => {
        list.addEventListener('dragover', e => {
            e.preventDefault();
            const afterElement = getDragAfterElement(list, e.clientY);
            const draggingCard = document.querySelector('.dragging');
            if (afterElement == null) {
                list.appendChild(draggingCard);
            } else {
                list.insertBefore(draggingCard, afterElement);
            }
        });
    });
}

function getDragAfterElement(container, y) {
    const draggableElements = [...container.querySelectorAll('.task-card:not(.dragging)')];

    return draggableElements.reduce((closest, child) => {
        const box = child.getBoundingClientRect();
        const offset = y - box.top - box.height / 2;
        if (offset < 0 && offset > closest.offset) {
            return { offset: offset, element: child };
        } else {
            return closest;
        }
    }, { offset: Number.NEGATIVE_INFINITY }).element;
}
