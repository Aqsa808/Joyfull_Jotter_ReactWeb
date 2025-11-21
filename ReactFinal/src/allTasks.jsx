import { deleteToDo, markDoneToDo } from "./slice";
import { useSelector, useDispatch } from 'react-redux'
import './allTasks.css'
export default function All() {
    const todos = useSelector((state) => state.todos);
    const dispatch = useDispatch();

    const del = (id) => {
        dispatch(deleteToDo(id));
    };
    const done = (id) => {
        dispatch(markDoneToDo(id));
    };
    return (
        <>
        <h1 id="main" className="sectionHeading">YOUR TASKS</h1>
            <ul>
                {todos.map((todo) => (
                    <li className="listTask" key={todo.id} style={{ backgroundColor: todo.taskDone ? '#B3DEE2' : '#EFCFE3' }}>
                        <h2 style={{ backgroundColor: todo.taskDone ? '#B3DEE2' : '#EFCFE3' }}>
                            Task: {todo.task}&ensp;&emsp;Date: {todo.date}&ensp;&emsp;Time: {todo.time}&ensp;&emsp;Category: {todo.category}</h2>
                        <div id="buttons" style={{ backgroundColor: todo.taskDone ? '#B3DEE2' : '#EFCFE3'  }}>
                            <button id="del" onClick={() => del(todo.id)}>
                                <i className="fa-solid fa-trash" style={{ color: '#000000', backgroundColor: '#E27396' }}></i>
                            </button>
                            <label id="done">
                                <input type="checkbox" checked={todo.taskDone} onChange={() => done(todo.id)} />
                            </label>
                        </div>
                    </li>
                ))}
            </ul>
            <h1 id="date" className="sectionHeading">DATE</h1>
            <ul>
                {todos.map((todo) => (
                    <li className="listTask" key={todo.id} style={{ backgroundColor: todo.taskDone ? '#B3DEE2' : '#EFCFE3'  }}>
                        <div className="todo" id="category">{todo.date}</div>
                        <div className="todo" id="tasks">{todo.task}</div>
                        <button className="button" onClick={() => del(todo.id)}>
                            <i className="fa-solid fa-trash" style={{ color: '#000000', backgroundColor: '#E27396' }}></i>
                        </button>
                        <label className="button">
                            <input type="checkbox" checked={todo.taskDone} onChange={() => done(todo.id)} />
                        </label>
                    </li>
                ))}
            </ul>
            <h1 id="time" className="sectionHeading">TIME</h1>
            <ul>
                {todos.map((todo) => (
                    <li className="listTask" key={todo.id} style={{ backgroundColor: todo.taskDone ? '#B3DEE2' : '#EFCFE3'  }}>
                        <div className="todo" id="category">{todo.time}</div>
                        <div className="todo" id="tasks">{todo.task}</div>
                        <button className="button" onClick={() => del(todo.id)}>
                            <i className="fa-solid fa-trash" style={{ color: '#000000', backgroundColor: '#E27396' }}></i>
                        </button>
                        <label className="button">
                            <input type="checkbox" checked={todo.taskDone} onChange={() => done(todo.id)} />
                        </label>
                    </li>
                ))}
            </ul>
            <h1 id="tasks" className="sectionHeading">TASKS</h1>
            <ul>
                {todos.map((todo) => (
                    <li className="listTask" key={todo.id} style={{ backgroundColor: todo.taskDone ? '#B3DEE2' : '#EFCFE3' }}>
                        <div className="todo" id="tasks">{todo.task}</div>
                        <button className="button" onClick={() => del(todo.id)}>
                            <i className="fa-solid fa-trash" style={{ color: '#000000', backgroundColor: '#E27396' }}></i>
                        </button>
                        <label className="button">
                            <input type="checkbox" checked={todo.taskDone} onChange={() => done(todo.id)} />
                        </label>
                    </li>
                ))}
            </ul>
            <h1 id="category" className="sectionHeading">CATEGORY</h1>
            <ul>
                {todos.map((todo) => (
                    <li className="listTask" key={todo.id} style={{ backgroundColor: todo.taskDone ? '#B3DEE2' : '#EFCFE3' }}>
                        <div className="todo" id="category">{todo.category}</div>
                        <div className="todo" id="tasks">{todo.task}</div>
                        <button className="button" onClick={() => del(todo.id)}>
                            <i className="fa-solid fa-trash" style={{ color: '#000000', backgroundColor: '#E27396' }}></i>
                        </button>
                        <label className="button">
                            <input type="checkbox" checked={todo.taskDone} onChange={() => done(todo.id)} />
                        </label>
                    </li>
                ))}
            </ul>
        </>
    )
}