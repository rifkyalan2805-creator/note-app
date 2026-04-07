const timeEl = document.getElementById('time')
const taskInput = document.getElementById('taskInput')
const priorityInput = document.getElementById('priority')
const dueDateInput = document.getElementById('dueDate')
const addTaskBtn = document.getElementById('addTaskBtn')
const todoTableBody = document.querySelector('#todoTable tbody')
const doneTableBody = document.querySelector('#doneTable tbody')
const clearTodoBtn = document.getElementById('clearTodo')
const clearDoneBtn = document.getElementById('clearDone')
const profileName = document.getElementById('profileName')
const profileRole = document.getElementById('profileRole')
const editProfileBtn = document.getElementById('editProfileBtn')

// Waktu real-time
function updateTime() {
  const now = new Date()
  const options = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }
  timeEl.textContent = now.toLocaleDateString('id-ID', options)
}
setInterval(updateTime, 1000)
updateTime()

// Simpan & ambil dari localStorage
function saveData() {
  localStorage.setItem('todoData', JSON.stringify(todoData))
  localStorage.setItem('doneData', JSON.stringify(doneData))
  localStorage.setItem(
    'profile',
    JSON.stringify({
      name: profileName.textContent,
      role: profileRole.textContent,
    })
  )
}

function loadData() {
  const savedTodo = JSON.parse(localStorage.getItem('todoData')) || []
  const savedDone = JSON.parse(localStorage.getItem('doneData')) || []
  const savedProfile = JSON.parse(localStorage.getItem('profile'))
  if (savedProfile) {
    profileName.textContent = savedProfile.name
    profileRole.textContent = savedProfile.role
  }
  return { savedTodo, savedDone }
}

let { savedTodo, savedDone } = loadData()
let todoData = savedTodo
let doneData = savedDone

// Tambah tugas
addTaskBtn.addEventListener('click', () => {
  const text = taskInput.value.trim()
  if (!text) return alert('Isi dulu tugasnya!')

  const task = {
    id: Date.now(),
    text,
    priority: priorityInput.value,
    created: new Date().toLocaleString('id-ID'),
    due: dueDateInput.value,
  }

  todoData.push(task)
  taskInput.value = ''
  dueDateInput.value = ''
  render()
  saveData()
})

// Render To-Do & Done
function render() {
  todoTableBody.innerHTML = ''
  doneTableBody.innerHTML = ''

  // Render To-Do
  todoData.forEach((task) => {
    const tr = document.createElement('tr')

    // Checkbox
    const tdCheck = document.createElement('td')
    const checkbox = document.createElement('input')
    checkbox.type = 'checkbox'
    checkbox.addEventListener('change', () => markDone(task.id))
    tdCheck.appendChild(checkbox)

    // Tugas
    const tdText = document.createElement('td')
    tdText.textContent = task.text

    // Prioritas
    const tdPriority = document.createElement('td')
    tdPriority.textContent = task.priority
    tdPriority.className = 'priority-' + task.priority

    // Dibuat
    const tdCreated = document.createElement('td')
    tdCreated.textContent = task.created

    // Due
    const tdDue = document.createElement('td')
    if (task.due) {
      tdDue.textContent = task.due
      const now = new Date()
      const dueDate = new Date(task.due)
      if (dueDate < now) {
        tdDue.classList.add('overdue')
        tdDue.textContent += ' (Overdue)'
      }
    } else {
      tdDue.textContent = '-'
    }

    // Aksi hapus
    const tdAction = document.createElement('td')
    const delBtn = document.createElement('button')
    delBtn.textContent = 'Hapus'
    delBtn.addEventListener('click', () => deleteTask(task.id, 'todo'))
    tdAction.appendChild(delBtn)

    tr.appendChild(tdCheck)
    tr.appendChild(tdText)
    tr.appendChild(tdPriority)
    tr.appendChild(tdCreated)
    tr.appendChild(tdDue)
    tr.appendChild(tdAction)

    todoTableBody.appendChild(tr)
  })

  // Render Done
  doneData.forEach((task) => {
    const tr = document.createElement('tr')

    const tdText = document.createElement('td')
    tdText.textContent = task.text

    const tdPriority = document.createElement('td')
    tdPriority.textContent = task.priority
    tdPriority.className = 'priority-' + task.priority

    const tdCreated = document.createElement('td')
    tdCreated.textContent = task.created

    const tdDone = document.createElement('td')
    tdDone.textContent = task.doneAt

    const tdAction = document.createElement('td')
    const delBtn = document.createElement('button')
    delBtn.textContent = 'Hapus'
    delBtn.addEventListener('click', () => deleteTask(task.id, 'done'))
    tdAction.appendChild(delBtn)

    tr.appendChild(tdText)
    tr.appendChild(tdPriority)
    tr.appendChild(tdCreated)
    tr.appendChild(tdDone)
    tr.appendChild(tdAction)

    doneTableBody.appendChild(tr)
  })
}

// Tandai selesai
function markDone(id) {
  const task = todoData.find((t) => t.id === id)
  if (!task) return
  todoData = todoData.filter((t) => t.id !== id)
  task.doneAt = new Date().toLocaleString('id-ID')
  doneData.push(task)
  render()
  saveData()
}

// Hapus task
function deleteTask(id, type) {
  if (type === 'todo') {
    todoData = todoData.filter((t) => t.id !== id)
  } else {
    doneData = doneData.filter((t) => t.id !== id)
  }
  render()
  saveData()
}

// Hapus semua
clearTodoBtn.addEventListener('click', () => {
  if (confirm('Yakin hapus semua To-Do?')) {
    todoData = []
    render()
    saveData()
  }
})
clearDoneBtn.addEventListener('click', () => {
  if (confirm('Yakin hapus semua Done?')) {
    doneData = []
    render()
    saveData()
  }
})

// Edit profil
editProfileBtn.addEventListener('click', () => {
  const name = prompt('Masukkan Nama:', profileName.textContent)
  const role = prompt('Masukkan Jabatan:', profileRole.textContent)
  if (name) profileName.textContent = name
  if (role) profileRole.textContent = role
  saveData()
})

// Render awal
render()