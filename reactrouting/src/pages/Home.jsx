import { useNavigate } from "react-router-dom";

function Home(){
 const navigate=useNavigate()
    return(<>
        <h1>Home Page</h1>
        <p >Welcome to the home page!</p>
        <button onClick={() => navigate("/aboutus")}>goto about page</button>
    </>)
}

export default Home;