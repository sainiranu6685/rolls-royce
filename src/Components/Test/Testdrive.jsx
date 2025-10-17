import React, { useRef } from 'react'
import  "./Testdrive.css"

import { GrLinkNext } from "react-icons/gr";
import { IoArrowBackOutline } from "react-icons/io5";


const Testdrive = () => {
    const slider=useRef();
    let  tx=0;
    const FaForward=()=>{
        if(tx >-50){
            tx-= 25;
        }
        slider.current.style.transform =`translateX(${tx}%)`;


    }
    const FaBackward=()=>{

          if(tx < 0){
            tx += 25;
        }
        slider.current.style.transform =`translateX(${tx}%)`;

    }

  return (
    <div className='test'>
        <IoArrowBackOutline  className='next-btn' onClick={FaForward}/>
<GrLinkNext className='back-btn' color='red' onClick={FaBackward}/>

        <div className="slider">
            <ul ref={slider}>
                <li>
                    <div className="slide">
                        <div className="user-infos">
                            <img src="https://tse3.mm.bing.net/th/id/OIP.ok7ebSLuXl7pYfr2RBn7qwHaEK?pid=Api&P=0&h=180" alt=""  className='rank'/>
                            <div>
                        
                        <h3>William Jackson</h3>
                        <span>Edustry,USA</span>
                        </div>
                    </div>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor sunt quidem fugit. Error, deserunt in.</p>
                </div>
                </li>
                  <li>
                    <div className="slide">
                        <div className="user-infos">
                            <img src="https://media.sketchfab.com/models/15e91e5ea6e94cab99b7150fe0a80944/thumbnails/da602a5415474770a8c758db065930c6/dbec8c2412664a028a0d608cf73464ed.jpeg" alt="" className='rank' />
                            <div>
                        
                        <h3>William Jackson</h3>
                        <span>Edustry,USA</span>
                        </div>
                    </div>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor sunt quidem fugit. Error, deserunt in.</p>
                </div>
                </li>
  <li>
                    <div className="slide">
                        <div className="user-infos">
                            <img src="https://i.pinimg.com/736x/cc/d4/da/ccd4daa7b7ce774acc5783ce00ac10f5--rolls-royce-d-animation.jpg" alt=""  className='rank'/>
                            <div>
                        
                        <h3>William Jackson</h3>
                        <span>Edustry,USA</span>
                        </div>
                    </div>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor sunt quidem fugit. Error, deserunt in.</p>
                </div>
                </li>

                 <li>
                    <div className="slide">
                        <div className="user-infos">
                            <img src="https://cdn.squaremile.com/featured_image_2x/60f9bf0a1bca0.jpeg" alt=""  className='rank'/>
                            <div>
                        
                        <h3>William Jackson</h3>
                        <span>Edustry,USA</span>
                        </div>
                    </div>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor sunt quidem fugit. Error, deserunt in.</p>
                </div>
                </li>


            
            </ul>
        </div>
      
    </div>
  )
}

export default Testdrive
