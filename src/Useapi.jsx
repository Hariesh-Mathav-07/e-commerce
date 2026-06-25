function Useapi(){
async function fetchdata(){
    const data=await fetch('https://uselessfacts.jsph.pl/api/v2/facts/random');
    const res=await data.json();
    console.log(res);
}
return(
    <div>Useapi</div>
)
}
export default Useapi;