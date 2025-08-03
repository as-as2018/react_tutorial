import Button from "../components/ui/Button";

function Home() {
  return (
    <>
      <h1 className="h-heading">Home Page</h1>
      <Button text="Submit" onClick={(v)=>console.log(v)} className="btn-secondary"/>
      <Button text="Click Me" onClick={(v)=>console.log(v)} className="btn-primary"/>
    </>
  );
}

export default Home;
