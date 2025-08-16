import { useEffect, useState }  from "react";
import './Todo.css';

 function Task({task,index,completeTask,removeTask}){
    return (
        <div className="task"      style={{ textDecoration: task.completed ? "line-through" : "" }}>
            {task.title}
            <button style={{background: "red"}} onClick={() => removeTask(index)}>X</button>
            <button onClick={() => completeTask(index)}>Complete</button>
        </div>
    )
 }

 function CreateTask({ addTask }) {
    const [value, setValue] = useState("");

    const handleSubmit = e => {
        e.preventDefault();
        if (!value) return;
        addTask(value);
        setValue("");
    }

    return (
        <form onSubmit={handleSubmit} className="create-task">
            <input
                type="text"
                value={value}
                placeholder="Add a new task"
                onChange={e => setValue(e.target.value)}
            />
        </form>
    );
}
 
 function Todo(){
    const [taskRemaining, setTaskRemaining] =useState(0);
    const [tasks,setTasks] = useState ([
        {title: "Grab Some Pizza",
            completed:true
        },
        {title: "Do your Workout",
            completed:true
        },
        {title: "Hangout with Friends",
            completed:false
        },
        {title: "Eat Vegitable and fruits",
            completed:true
        }
    ]);

    useEffect(()=> {
        setTaskRemaining(tasks.filter(task => !task.completed).length)
    });
    
    const addTask = title => {
        const newTasks = [...tasks, { title, completed: false }];
        setTasks(newTasks);
    };

    const completeTask = index => {
        const newTasks = [...tasks];
        newTasks[index].completed = true;
        setTasks(newTasks)
    }
    const removeTask = index => {
        const newTasks = [...tasks];
        newTasks.splice(index,1);
        setTasks(newTasks)
    }
    return  (
        <div className="todo-container">
            <div className="header"> TODO - ITEMS</div>
            <div className="header-pending"> Pending Task: ({taskRemaining})</div>
            <div className="tasks">{
                tasks.map((task,index)=>
                     (<Task
                            task={task}
                            index = {index}
                            completeTask={completeTask}
                            removeTask={removeTask}
                            key={index}
                            /> 
                    ))}
            </div>
            <div className="create-task" >
                    <CreateTask addTask={addTask} />
                </div>
        </div>
    )
 }
    
    export default Todo;
