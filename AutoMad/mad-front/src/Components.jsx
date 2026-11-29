import {useState} from 'react'
import {getStory, getFromText, getPage, translatePage, saveStory, blanksFromText, translateFromText} from './Api.jsx';

export function PrewrittenStories({stories, selectedStory, setSelectedStory, setShowStory, setStoryHTML}){
	
	let handleStoryChange = (event) => {
		setSelectedStory(event.target.value);
	}
	
	return(
		<div>
		<select className="select select-bordered select-xs" onChange={handleStoryChange} value={selectedStory}>
            {stories.map((story, i) => <option key={i} value={story}>{story}</option>)}
        </select> 
		<button  className="btn btn-outline btn-sm" onClick={()=> getStory(selectedStory, setStoryHTML, setShowStory)}>Submit</button>
		</div>
	)
}

export function PasteText({setShowStory, setShowBlanks, setStoryHTML, setBlanks}){	
	const [pastedText, setPastedText] = useState();
	const [sillyness, setSillyness] = useState(16);
	
	let handleTextChange = (event) => {
		setPastedText(event.target.value);
	}
	
	let handleSillyChange = (event) => {
		setSillyness(event.target.value);
	}
	
	return(
	<div>
	<textarea className="textarea textarea-xl w-full" placeholder="Paste text here"  onChange={handleTextChange} value={pastedText}></textarea>
	<input type="range" min={0} max="100" className="range" onChange={handleSillyChange} value={sillyness}></input>
	<button  className="btn btn-outline btn-sm" onClick={()=> getFromText(pastedText, sillyness, setStoryHTML, setShowStory)}>Make it silly</button>
	<button  className="btn btn-outline btn-sm" onClick={()=> blanksFromText(pastedText, sillyness, setStoryHTML, setShowStory, setShowBlanks, setBlanks)}>
	Give me blanks</button>
	<button  className="btn btn-outline btn-sm" onClick={()=> translateFromText(pastedText, sillyness, setStoryHTML, setShowStory)}>Google transloop</button>
	</div>
	)
}

export function SillyPage({setShowStory, setStoryHTML}){
	const [url, setUrl] = useState();
	const [sillyness, setSillyness] = useState(33);
	
	let handleTextChange = (event) => {
		setUrl(event.target.value);
	}
	
	let handleSillyChange = (event) => {
		setSillyness(event.target.value);
	}
	
	function getPageFromAPI(url, sillyness, setPageHTML){
		getPage(url, sillyness, setPageHTML);
		setShowStory(true);
	}
	
	function translatePageFromAPI(url, sillyness, setPageHTML){
		translatePage(url, sillyness, setPageHTML);
		setShowStory(true);
	}
	
	
	return(
	<div>
	<textarea className="textarea textarea-lg w-full" placeholder="Paste url"  onChange={handleTextChange} value={url}></textarea>
	<input type="range" min={0} max="100" className="range" onChange={handleSillyChange} value={sillyness}></input>
	<button  className="btn btn-outline btn-sm" onClick={()=> getPageFromAPI(url, sillyness, setStoryHTML, setShowStory)}>Submit</button>
	<button  className="btn btn-outline btn-sm" onClick={()=> translatePageFromAPI(url, sillyness, setStoryHTML, setShowStory)}>Google transloop</button>
	</div>
	)
}

export function StoryDisplay({storyHTML, setShowStory}){
	
	function createMarkup(){
        return {__html: storyHTML};
    }
	return(
	<div>
	 <button  className="btn btn-outline btn-sm" onClick={()=> setShowStory(false)}>Back</button>
	 <button  className="btn btn-outline btn-sm" onClick={()=> saveStory(storyHTML)}>Save</button>
	 <div dangerouslySetInnerHTML={createMarkup()}/>
	 </div>
	 )
}

export function BlanksEntry({storyHTML, replaceBlanks, blanks, setBlanks}){
	
	function handleChange(blank){
		blank.name=event.target.value;
	}
	
	return(
	<div>
	{blanks.map(blank=><textarea className="textarea textarea-xl" placeholder={blank.name} onChange={(e) => {handleChange(blank)}}></textarea>)}
	<button  className="btn btn-outline btn-sm" onClick={()=> replaceBlanks()}>Submit Words</button>
	</div>
	)
}
