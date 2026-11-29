import axios from "axios";

const hostIP = "" // same origin as Flask

export function getStories(setStories){
	axios.get(hostIP + "/stories").then((response) => {
		const stories = new Array();		
		Object.keys(response.data).forEach(function(key) {
			stories.push(response.data[key])
		});
		setStories(stories);
	}).catch((error) => {
      console.log(error);
    });
}

export function getStory(story, setStoryHTML, setShowStory){
	const formData = new FormData();
	formData.append("stories",story);
	const config = {
		headers: {
		  "content-type": "multipart/form-data",
		},
	};
	const url = hostIP + "/story";
	axios.post(url, formData, config).then((response) => {
	setStoryHTML(response.data.story);
	setShowStory(true);
  })
    .catch((error) => {
      handleAxiosError(error, renderError);
    });
}

export function getFromText(story, sillyness, setStoryHTML, setShowStory){
	const formData = new FormData();
	formData.append("text", story);
	formData.append("sillyness", sillyness);
	const config = {
		headers: {
		  "content-type": "multipart/form-data",
		},
	};
	const url = hostIP + "/text";
	axios.post(url, formData, config).then((response) => {
	setStoryHTML(response.data.story);
	console.log(response);
	console.log(response.data);
	console.log(response.data.data);
	setShowStory(true);
  })
    .catch((error) => {
      handleAxiosError(error, renderError);
    });
}

export function translateFromText(story, sillyness, setStoryHTML, setShowStory){
	const formData = new FormData();
	formData.append("text", story);
	formData.append("sillyness", sillyness);
	const config = {
		headers: {
		  "content-type": "multipart/form-data",
		},
	};
	const url = hostIP + "/translate";
	axios.post(url, formData, config).then((response) => {
	setStoryHTML(response.data.story);
	console.log(response);
	console.log(response.data);
	console.log(response.data.data);
	setShowStory(true);
  })
    .catch((error) => {
      handleAxiosError(error, renderError);
    });
}

export function blanksFromText(story, sillyness, setStoryHTML, setShowStory, setShowBlanks, setBlanks){
	const formData = new FormData();
	formData.append("text", story);
	formData.append("sillyness", sillyness);
	const config = {
		headers: {
		  "content-type": "multipart/form-data",
		},
	};
	const url = hostIP + "/blanks";
	axios.post(url, formData, config).then((response) => {
	setStoryHTML(response.data.story);
	console.log(response);
	console.log(response.data);
	console.log(response.data.data);
	setShowStory(true);
	setShowBlanks(true);
	setBlanks(response.data.blanks);
  })
    .catch((error) => {
      handleAxiosError(error, renderError);
    });
}

export function getPage(pageURL, sillyness, setStoryHTML, setShowStory){
	const formData = new FormData();
	formData.append("targetURL", pageURL);
	formData.append("sillyness", sillyness);
	const config = {
		headers: {
		  "content-type": "multipart/form-data",
		},
	};
	const url = hostIP + "/renderPage";
	axios.post(url, formData, config).then((response) => {
		console.log(response);
		setStoryHTML(response.data.html);
		setShowStory(true);
  })
    .catch((error) => {
      handleAxiosError(error, renderError);
    });
}

export function translatePage(pageURL, sillyness, setStoryHTML, setShowStory){
	const formData = new FormData();
	formData.append("targetURL", pageURL);
	formData.append("sillyness", sillyness);
	const config = {
		headers: {
		  "content-type": "multipart/form-data",
		},
	};
	const url = hostIP + "/translatePage";
	axios.post(url, formData, config).then((response) => {
		console.log(response);
		setStoryHTML(response.data.html);
		setShowStory(true);
  })
    .catch((error) => {
      handleAxiosError(error, renderError);
    });
}

export function saveStory(storyHTML){
	const url = hostIP + "/storySaver";
	axios.post(url, {
	"story": storyHTML}).then((response) => {
		console.log(response);
  })
    .catch((error) => {
      handleAxiosError(error, renderError);
    });
}
