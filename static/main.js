
        document.addEventListener('DOMContentLoaded', function() {
            const taskForm = document.getElementById('taskForm');
            const taskList = document.getElementById('taskList');
            const taskCount = document.getElementById('taskCount');
            
            // بارگذاری تسک‌ها از سرور
            function loadTasks() {
                fetch('/api/tasks')
                    .then(response => response.json())
                    .then(tasks => {
                        taskList.innerHTML = '';
                        tasks.forEach(task => {
                            addTaskToDOM(task);
                        });
                        updateTaskCount();
                    });
            }
            
            // افزودن تسک جدید
            taskForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const title = document.getElementById('title').value;
                const description = document.getElementById('description').value;
                
                fetch('/api/tasks', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        title: title,
                        description: description
                    })
                })
                .then(response => response.json())
                .then(task => {
                    addTaskToDOM(task);
                    taskForm.reset();
                    updateTaskCount();
                });
            });
            
            // افزودن تسک به DOM
            function addTaskToDOM(task) {
                const taskItem = document.createElement('div');
                taskItem.className = `list-group-item task-item d-flex justify-content-between align-items-center ${task.is_done ? 'done' : ''}`;
                taskItem.dataset.id = task.id;
                
                taskItem.innerHTML = `
                    <div>
                        <h5 class="mb-1">${task.title}</h5>
                        ${task.description ? `<p class="mb-1 text-muted">${task.description}</p>` : ''}
                        <small class="text-muted">${new Date(task.created_at).toLocaleString('fa-IR')}</small>
                    </div>
                    <div class="btn-group">
                        <button class="btn btn-sm ${task.is_done ? 'btn-outline-success' : 'btn-success'} toggle-btn">
                            ${task.is_done ? 'بازگشت' : 'انجام شد'}
                        </button>
                        <button class="btn btn-sm btn-danger delete-btn">حذف</button>
                    </div>
                `;
                
                taskList.appendChild(taskItem);
                
                // رویداد تغییر وضعیت
                taskItem.querySelector('.toggle-btn').addEventListener('click', function() {
                    toggleTaskStatus(task.id, !task.is_done);
                });
                // رویداد  
                taskItem.querySelector('.toggle-btn').addEventListener('click', function() {
                    toggleTaskStatus(task.id, !task.is_done);
                });
                
                // رویداد حذف
                taskItem.querySelector('.delete-btn').addEventListener('click', function() {
                    deleteTask(task.id);
                });
            }
            
            // تغییر وضعیت تسک
            function toggleTaskStatus(id, isDone) {
                fetch(`/api/tasks/${id}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        is_done: isDone
                    })
                })
                .then(() => {
                    loadTasks();
                });
            }
            
            // حذف تسک
            function deleteTask(id) {
                if (confirm('آیا از حذف این تسک مطمئن هستید؟')) {
                    fetch(`/api/tasks/${id}`, {
                        method: 'DELETE'
                    })
                    .then(() => {
                        loadTasks();
                    });
                }
            }
            
            // به‌روزرسانی تعداد تسک‌ها
            function updateTaskCount() {
                const count = taskList.children.length;
                taskCount.textContent = count;
            }
            
            // بارگذاری اولیه
            loadTasks();
        });