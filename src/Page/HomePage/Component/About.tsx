import backgroundcontent from '../../../assets/yati-event.jpg'
const styles = {
    container:{
        minHeight:"400px", 

        
    }
}
export const About = ()=>{
    return(
        <section>
            <div className="">
                <div className="row">
                    <div className="col-md-6" style={{backgroundImage:`url(${backgroundcontent})`,backgroundSize:"cover",backgroundPosition:'center',backgroundRepeat:'no-repeat', ...styles.container}}>
                        
                    
                    </div>
                    <div className="col-md-6" style={{...styles.container, backgroundColor:"black", color:"white", padding:"5%"}}>
                        
                        <h2 style={{textAlign:"center"}}>
                            Lorem, ipsum dolor sit amet consectetur adipisicing elit. 
                            Nihil accusantium aperiam, aliquam delectus
                        </h2>
                        
                    </div>
                </div>
            </div>
        </section>
    )
}