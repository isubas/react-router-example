import { useState, useEffect } from "react";
import { useParams } from "react-router";

const TodoDetail = () => {

    const { id } = useParams();
    const [todo, setTodo] = useState(null);

    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/todos/${id}`)
            .then(response => response.json())
            .then(data => setTodo(data));

        return () => {
            console.log(`TodoDetail with id: ${id} is unmounting`);
        }
    }, [id]);

    if (!todo) {
        return <div>Yükleniyor...</div>;
    }

    return (
        <div>
            <h2>Yapılacak İş Detayı</h2>

            <p><strong>ID:</strong> {id}</p>
            <p><strong>Başlık:</strong> {todo.title}</p>
            <p><strong>Durum:</strong> {todo.completed ? "Tamamlandı" : "Tamamlanmadı"}</p>
        </div>
    );
}

export default TodoDetail;
