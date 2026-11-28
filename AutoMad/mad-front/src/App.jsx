import {useEffect, useState } from 'react'
import {PrewrittenStories, PasteText, SillyPage, StoryDisplay, BlanksEntry} from './Components.jsx';
import {getStories} from './Api.jsx';
import './App.css'

function App() {
  const [stories, setStories] = useState(["loading stories"]);
  const [selectedStory, setSelectedStory] = useState();
  const [showStory, setShowStory] = useState(false);
  const [showBlanks, setShowBlanks] = useState(false);
  const [storyHTML, setStoryHTML] = useState("loading");
  const [blanks, setBlanks] = useState();

	useEffect(() => {
		getStories(setStories);
	}, []
	);
	
	function replaceBlanks(){
		setShowBlanks(false);
		let story = storyHTML;
		let blankList = blanks;
		const reg = /__\w+__/;
		console.log(reg);
		for (const blank of blankList) {
			story = story.replace(reg,blank.name);
		}
		setStoryHTML(story);
	}

  return (
    <>{showStory ? <>{showBlanks ? <BlanksEntry replaceBlanks={replaceBlanks} storyHTML={storyHTML} blanks={blanks} setBlanks={setBlanks}/>:
	<StoryDisplay setShowStory={setShowStory} storyHTML={storyHTML}/> }</>
	:
      <div>
        Select a prewritten story:
			<PrewrittenStories stories={stories} selectedStory={selectedStory} setSelectedStory={setSelectedStory} 
								setShowStory={setShowStory} setStoryHTML={setStoryHTML}/>
			<PasteText setShowStory={setShowStory} setStoryHTML={setStoryHTML}  setShowBlanks={setShowBlanks} setBlanks={setBlanks}/>
			<SillyPage setShowStory={setShowStory} setStoryHTML={setStoryHTML} />
	</div>}
    </>
  )
}

export default App
