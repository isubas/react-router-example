import { useParams } from "react-router";

const SplatExample = () => {
    const { "*": path } = useParams();

    return (
        <div>
            <h2>Splat Örneği</h2>
            <p><strong>Tüm Parametreler:</strong> {path}</p>
        </div>
    );
}

export default SplatExample;
