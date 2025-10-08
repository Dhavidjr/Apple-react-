import pic from '../assets/pic1.png'
import dave from '../assets/pic2.png'



function Body(){
    return(
        <div>
            <div className="one">
        <h1>iPhone</h1>
        <p>Meet the iPhone 16 family </p>
        <button type="Submit"> Learn More</button>
        <img src= {pic} alt="" className ='pic-img' />
    
    </div>

     <div className="two">
        <h1>MacBook Air</h1>
        <p>Sky blue colour. Sky high performance with m4</p>
        <button type="Submit"> Learn more</button>
        <img src={dave} alt="" className ='dave-img'/>
      
        
    </div>
        </div>
    )
}
export default Body 