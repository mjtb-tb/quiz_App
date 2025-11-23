import './Header.css';
import { MdOutlineSportsBasketball } from "react-icons/md";
import { IoIosMusicalNotes } from "react-icons/io";
import { ImFilm } from "react-icons/im";
import { MdScience } from "react-icons/md";
export default function Header(){
    return(
        <>
            <footer className="footer">
                <div className="footer__top">
                    <div className='footer__top-Icon'>
                        <img className='footer__top-Icon-img' src="./images/quizIcon.png" alt="" />    
                    </div>
                    
                </div>
                <div className="footer__bottom">
                    <div className="footer__bottom-content">
                        <div className="footer__bottom-item">
                            <div className="footer__bottom-item-logo">
                                <MdOutlineSportsBasketball />
                            </div>
                            <div className="footer__bottom-item-text">sport</div>
                        </div>
                        <div className="footer__bottom-item">
                            <div className="footer__bottom-item-logo">
                                <IoIosMusicalNotes />
                            </div>
                            <div className="footer__bottom-item-text">music</div>
                        </div>
                        <div className="footer__bottom-item">
                            <div className="footer__bottom-item-logo">
                                <ImFilm />
                            </div>
                            <div className="footer__bottom-item-text">film</div>
                        </div>
                        <div className="footer__bottom-item">
                            <div className="footer__bottom-item-logo">
                                <MdScience />
                            </div>
                            <div className="footer__bottom-item-text">science</div>
                        </div>
                        <div className="footer__bottom-item">
                            <div className="footer__bottom-item-logo">
                            </div>
                            <div className="footer__bottom-item-text">and etc...</div>
                        </div>




                        <div className="footer__bottom-item">
                            <div className="footer__bottom-item-logo">
                                <MdOutlineSportsBasketball />
                            </div>
                            <div className="footer__bottom-item-text">sport</div>
                        </div>
                        <div className="footer__bottom-item">
                            <div className="footer__bottom-item-logo">
                                <IoIosMusicalNotes />
                            </div>
                            <div className="footer__bottom-item-text">music</div>
                        </div>
                        <div className="footer__bottom-item">
                            <div className="footer__bottom-item-logo">
                                <ImFilm />
                            </div>
                            <div className="footer__bottom-item-text">film</div>
                        </div>
                        <div className="footer__bottom-item">
                            <div className="footer__bottom-item-logo">
                                <MdScience />
                            </div>
                            <div className="footer__bottom-item-text">science</div>
                        </div>
                        <div className="footer__bottom-item">
                            <div className="footer__bottom-item-logo">
                            </div>
                            <div className="footer__bottom-item-text">and etc...</div>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    )
}