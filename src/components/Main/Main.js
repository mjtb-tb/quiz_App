import './Main.css';
import { useEffect, useState,useRef } from 'react';
import { IoMdRefresh } from "react-icons/io";

export default function Main(){

    const [selectedCategory,setSelectedCategory] = useState('sport_and_leisure')
    const [selectedDifficulty,setSelectedDifficulty] = useState('easy')
    const [question,setQuestion] = useState([])
    const [options,setOptions] = useState([])
    const [showCorrectMessage,setShowCorrectMessage] = useState(false)
    const [showInCorrectMessage,setShowInCorrectMessage] = useState(false)
    const [points,setpoints] = useState(0)
    const [fetchError,setFetchError] = useState(false)
    const IsMount = useRef(false)

//The Trivia API
// test: 
// fetch('https://the-trivia-api.com/v2/questions?categories=science,film&limit=5&difficulties=medium')
//خروجی:
// [
//   {
//     "category": "Science",
//     "difficulty": "medium",
//     "question": { "text": "What gas do plants absorb from the atmosphere?" },
//     "correctAnswer": "Carbon Dioxide",
//     "incorrectAnswers": ["Oxygen", "Nitrogen", "Helium"]
//   }
// ]

    async function receiveQuestion(){
        try{
            const response = await fetch(`https://the-trivia-api.com/v2/questions?categories=${selectedCategory}&limit=1&difficulties=${selectedDifficulty}`)
            if(!response.ok){
                throw new Error(`error`)
            }
            const data = await response.json()
            console.log(data)
            setQuestion(data)
            let newArray = [... data[0].incorrectAnswers,data[0].correctAnswer]
            let shuffledArray = shuffleArray([...newArray])
            setOptions(shuffledArray)
            setFetchError(false)

        }
        catch(err){
            setFetchError(true)
            console.log(err)
        }


    }


    function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        // تولید یک عدد تصادفی بین 0 و i
        const j = Math.floor(Math.random() * (i + 1));

        // جابه‌جایی عناصر array[i] و array[j]
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
    }

    function chooseOptionHandler(answer){
        if(answer == question[0].correctAnswer){
            setShowCorrectMessage(true)
            if(question[0].difficulty == 'easy'){
                setpoints((prev)=>prev+1)
            }
            else if(question[0].difficulty == 'medium'){
                setpoints((prev)=>prev+2)
            }
            else if(question[0].difficulty == 'hard'){
                setpoints((prev)=>prev+3)
            }

            setTimeout(()=>{setShowCorrectMessage(false)},3000)

        }
        else{
            setShowInCorrectMessage(true)
            setTimeout(()=>{setShowInCorrectMessage(false)},3000)
        }
        setQuestion([])
        setOptions([])
    }

    useEffect(()=>{
        console.log(options)
    },[options])

    useEffect(()=>{
        let receivePoints = localStorage.getItem('quizApp_point')
        setpoints(JSON.parse(receivePoints))
        console.log('teast1')
    },[])

    useEffect(()=>{
        if(IsMount.current){
            localStorage.setItem('quizApp_point',JSON.stringify(points))
            console.log('test')
        }else{
            IsMount.current = true
        }
    },[points])


    return(
        <>
            <main className="main">
                <div className='main__categoryTitle'>choose a category</div>
                <div className="main__category">
                    <div className={`main__category-item ${selectedCategory == 'sport_and_leisure'?'selectedCategory':''}`} onClick={()=>setSelectedCategory('sport_and_leisure')} >
                        <div className={`main__category-item-text`}>sport and leisure</div>
                    </div>
                    <div className={`main__category-item ${selectedCategory == 'film_and_tv'?'selectedCategory':''}`} onClick={()=>setSelectedCategory('film_and_tv')}>
                        <div className={`main__category-item-text` }>film and tv</div>
                    </div>
                    <div className={`main__category-item ${selectedCategory == 'science'?'selectedCategory':''}`} onClick={()=>setSelectedCategory('science')}>
                        <div className={`main__category-item-text` }>science</div>
                    </div>
                    <div className={`main__category-item ${selectedCategory == 'music'?'selectedCategory':''}`} onClick={()=>setSelectedCategory('music')}>
                        <div className={`main__category-item-text` }>music</div>
                    </div>
                    <div className={`main__category-item ${selectedCategory == 'history'?'selectedCategory':''}`} onClick={()=>setSelectedCategory('history')}>
                        <div className={`main__category-item-text` }>history</div>
                    </div>
                    <div className={`main__category-item ${selectedCategory == 'arts_and_literature'?'selectedCategory':''}`} onClick={()=>setSelectedCategory('arts_and_literature')}>
                        <div className={`main__category-item-text` }>arts and literature</div>
                    </div>
                    <div className={`main__category-item ${selectedCategory == 'geography'?'selectedCategory':''}`} onClick={()=>setSelectedCategory('geography')}>
                        <div className={`main__category-item-text` }>geography</div>
                    </div>
                    <div className={`main__category-item ${selectedCategory == 'food_and_drink'?'selectedCategory':''}`} onClick={()=>setSelectedCategory('food_and_drink')}>
                        <div className={`main__category-item-text` }>food and drink</div>
                    </div>
                    <div className={`main__category-item ${selectedCategory == 'general_knowledge'?'selectedCategory':''}`} onClick={()=>setSelectedCategory('general_knowledge')}>
                        <div className={`main__category-item-text` }>general knowledge</div>
                    </div>
                </div>


                <div className='main__difficultyTitle'>choose a difficulty</div>
                <div className='main__difficulty'>
                    <div className={`main__difficulty-item  main__difficulty-item-easy ${selectedDifficulty == 'easy'?'selectedDifficultyEasy':''}`} onClick={()=>setSelectedDifficulty('easy')}>
                        <div className={`main__difficulty-item-text`} >easy</div>
                    </div>
                    <div className={`main__difficulty-item  main__difficulty-item-medium ${selectedDifficulty == 'medium'?'selectedDifficultyMedium':''}`}onClick={()=>setSelectedDifficulty('medium')}>
                        <div className={`main__difficulty-item-text`} >medium</div>
                    </div>
                    <div className={`main__difficulty-item  main__difficulty-item-hard ${selectedDifficulty == 'hard'?'selectedDifficultyHard':''}`} onClick={()=>setSelectedDifficulty('hard')}>
                        <div className={`main__difficulty-item-text`} >hard</div>
                    </div>
                </div>

                <div className='main__questionBox-container'>
                    <div className='main__questionBox'>
                        <div className='main__questionBox-scores'>
                            {/* <div className='main__questionBox-scores-correctAnswersCount'>
                                <div className='main__questionBox-scores-correctAnswersCount-title'>number of correct answers:</div>
                                <div className='main__questionBox-scores-correctAnswersCount-text'>7</div>
                            </div> */}
                            <div className='main__questionBox-scores-points'>
                                <div className='main__questionBox-scores-pointTitle'>points:</div>
                                <div className='main__questionBox-scores-pointtext'>{points}</div>
                            </div>
                        </div>
                        {
                            question.length>0 && (<div className='main__questionBox-question'>{question[0].question.text}</div>)
                        }
                        <div className='main__questionBox-form'>
                            {
                                options.length>0 ? (
                            <>
                                <div className='main__questionBox-form-option' onClick={(e)=>chooseOptionHandler(e.target.innerText)}>{options[0]}</div>
                                <div className='main__questionBox-form-option' onClick={(e)=>chooseOptionHandler(e.target.innerText)}>{options[1]}</div>
                                <div className='main__questionBox-form-option' onClick={(e)=>chooseOptionHandler(e.target.innerText)}>{options[2]}</div>
                                <div className='main__questionBox-form-option' onClick={(e)=>chooseOptionHandler(e.target.innerText)}>{options[3]}</div>
                            </>                         
                            ): (<>
                                    <div className='main__questionBox-form-buttonContainer'>
                                        <button className='main__questionBox-form-button' onClick={receiveQuestion}>{fetchError?<><IoMdRefresh className='main__questionBox-form-button-icon'/><div>Try Again</div></>:'Show Question'}</button>
                                    </div>
                                </>)
                            }

                        </div>
                    </div>
                </div>
                <div className={`main__correctMessageContainer ${showCorrectMessage?'showMessageCorrect':''}`}>
                    <div className='main__correctMessage'>the answer is correct</div>   
                </div>
                <div className={`main__incorrectMessageContainer ${showInCorrectMessage?'showMessageIncorrect':''}`}>
                    <pre className='main__incorrectMessage'>the answer is not correct</pre> 
                </div>
            </main>
        </>
    )
}