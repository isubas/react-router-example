import { useEffect, useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router';

const Todos = () => {
    const [todos, setTodos] = useState([]);
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/todos')
            .then(response => response.json())
            .then(data => setTodos(data.slice(0, 10)));

        return () => {
            console.log('Cleanup on unmount');
        }
    }, []);

    if (todos.length === 0) {
        return <div>Yükleniyor...</div>;
    }

    return (
        <div>
            <h2>Yapılacaklar</h2>
            <p><strong>q:</strong> {searchParams.get('q')}</p>
            <p><strong>key:</strong> {searchParams.get('key')}</p>
            <ul>
                {todos.map(todo => (
                    <li key={todo.id}>
                        {todo.title} {todo.completed ? "(Tamamlandı)" : "(Tamamlanmadı)"}

                        <Link to={`/todos/${todo.id}`} style={{ marginLeft: '10px' }}>
                            Detaya Git Link ile
                        </Link>

                        <button style={{ marginLeft: '10px' }} onClick={() => {
                            navigate(`/todos/${todo.id}`);
                        }}>
                            Detaya Git Buton ile (navigate)
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Todos;
