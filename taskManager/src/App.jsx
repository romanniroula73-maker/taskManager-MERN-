import './App.css'
import { useState } from 'react'
function Header()
{
  const name ='Roman';
  const App = 'Task Manager';
  return(
    <h1>{name}'s {App}</h1>
  )
}
function Footer()
{
  return(
    <div className='footer'  style={{ color:'white', textAlign:'center', bottom:0,left:0, width:'100%', zIndex:1000, position:'fixed'}}>
      <h6 style={{margin:0}}>Created by Roman </h6>
      </div>
  )
}
function TaskItem({title,completed,onToggle,onDelete,onEdit})
{
  return(<div>
    <h3>{title}</h3>
    <p>{completed ?'completed' : 'pending'}</p>
    <button onClick={onToggle}>
      {completed ? 'mark Pending' : 'mark completed'}
    </button>
    <button onClick={onEdit}>Edit</button>
    <button onClick={onDelete}>
      Delete
    </button>
  </div>)
}

function App() {
  const [tasks, setTasks] = useState([
    { id:1,title: 'learn javascript', completed: true },
    { id:2,title: 'learn react', completed: false },
    { id:3,title: 'Build Task Manager', completed: false }
  ]);
  const [newTask, setNewTask]=useState('');
  function deleteTask(id){
  setTasks(tasks.filter(task=>task.id !== id));
}


  function addTask(){
    if (newTask.trim() ===''){
      return;
    }
    const task ={
      id: Date.now(),
      title: newTask,
      completed: false
    };
    setTasks([...tasks,task]);
    setNewTask('');
  }
  function editTask(id){
    const updatedTitle=prompt('enter the updated task name:');
    if(updatedTitle===null || updatedTitle.trim()==='')
    {return;}
    setTasks(tasks.map(task=>
      task.id===id ?
      {...task,title: updatedTitle.trim()}:task
    ));
  }
  function toggleTasks(id){
    setTasks(tasks.map(task=>
      task.id=== id ?{...task,completed:!task.completed}:task
    ));

  }
  
  return( 
  <div className='App'>
    <Header />
    <main style={{ flex: 1, justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
      

      <p>Organizes your work and track your progress</p>
      <p>Manage Your daily task.</p>
      <input 
      type='text' 
      placeholder='Add new task'
      value={newTask}
      onChange={(e)=>setNewTask(e.target.value)}
      />

      <button onClick={addTask}>Add Task</button>

      <div>
         {tasks.map((task)=>(
          <TaskItem 
          key={task.id}
           title={task.title}
           completed={task.completed}
           onToggle={()=>toggleTasks(task.id)}
           onDelete={()=>deleteTask(task.id)}
           onEdit={()=>editTask(task.id)}
          />
        ))}
      </div>
    </main>
    <Footer/>
  </div>
 );
}

export default App
