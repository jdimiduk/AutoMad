# -*- coding: utf-8 -*-
"""
Created on Thu Oct 17 14:08:59 2024

@author: dragon
"""

from flask import Flask, render_template, request
from markupsafe import Markup
from pathlib import Path
import pandas as pd
import json
from flask_cors import CORS, cross_origin       

from madLibFeeder import noPeeling
import autoMad
import soupPourer
import storySaver
import wordGrabber
import googlePourer

frontend  = Path(__file__).parent /"mad-front"/"dist"
app = Flask(__name__,  template_folder = frontend, static_folder = frontend, static_url_path = "")

cors = CORS(app)
app.config['CORS_HEADERS'] = 'Content-Type'

@app.route("/storyz", methods = ['POST'])
@cross_origin()
def story():
    pickedStory = request.form.get('stories')
    if pickedStory is not None:
        rawStory = wordGrabber.getStory(wordGrabber.getStoryByName(pickedStory))
        if "|" in rawStory: #is used in prepared stories with manual word choice, they should not go through the automatic process
            story = noPeeling(rawStory)
        else:
            story = autoMad.autoMad(rawStory,33,wordGrabber.getDictionary()).replace("\n","<br>")
        story = Markup(story)
        return render_template('story.html',story=story)
    autoStory = request.form.get('storyPaste')
    if autoStory is not None:
        sillyFactor = request.form.get('sillyness')
        story = autoMad.autoMad(autoStory,int(sillyFactor),wordGrabber.getDictionary(), ['pokemon'])
        story = Markup(story)
        return render_template('story.html',story=story)
    return render_template('story.html',story='no story found')

@app.route("/renderPage", methods = ['POST'])
@cross_origin()
def renderPage():
    soupSpoon = request.form.get('targetURL')
    sillyFactor = request.form.get('sillyness')
    pageout = soupPourer.madPage(soupSpoon,int(sillyFactor))
    pageoutJson = json.dumps(pageout)
    pageJson= '{"html": ' + pageoutJson + '}'
    return pageJson

@app.route("/storySaver", methods = ( ['POST']))
@cross_origin()
def saveStory():
    storySaver.saveStory(request.json.get('story'))
    return '',204

@app.route("/", methods = (['GET']))
@cross_origin()
def serveReact():
    return render_template("index.html")

@app.route("/stories", methods = (["GET", "OPTIONS"]))
@cross_origin()
def getStories():
    return wordGrabber.getStories().to_json()
    
@app.route("/story", methods = (["POST"]))
@cross_origin()
def getStory():
    pickedStory = request.form.get('stories')
    rawStory = wordGrabber.getStory(wordGrabber.getStoryByName(pickedStory))
    if "|" in rawStory: #is used in prepared stories with manual word choice, they should not go through the automatic process
        story = noPeeling(rawStory)
    else:
        story = autoMad.autoMad(rawStory,33,wordGrabber.getDictionary()).replace("\n","<br>")
    storyDump = json.dumps(story)
    storyJson = '{"story": ' + storyDump + '}'
    wordGrabber.getPosDictionary
    return storyJson
    
@app.route("/text", methods = (["POST"]))
@cross_origin()
def madText():
    text = request.form.get('text')
    sillyFactor = request.form.get('sillyness')
    story = autoMad.autoMad(text,int(sillyFactor),wordGrabber.getDictionary(), ['pokemon'])
    storyDump = json.dumps(story)
    storyJson = '{"story": ' + storyDump + '}'
    wordGrabber.getPosDictionary()
    return storyJson

@app.route("/translate", methods = (["POST"]))
@cross_origin()
def madTranslate():
    text = request.form.get('text')
    sillyFactor = request.form.get('sillyness')
    story = autoMad.autoMad(text,int(sillyFactor),wordGrabber.getDictionary(), ['pokemon'])
    storyDump = json.dumps(story)
    storyJson = '{"story": ' + storyDump + '}'
    wordGrabber.getPosDictionary()
    return storyJson

@app.route("/translatePage", methods = ['POST'])
@cross_origin()
def translatePage():
    soupSpoon = request.form.get('targetURL')
    sillyFactor = request.form.get('sillyness')
    pageout = googlePourer.translatePage(soupSpoon,int(sillyFactor))
    pageoutJson = json.dumps(pageout)
    pageJson= '{"html": ' + pageoutJson + '}'
    return pageJson


@app.route("/blanks", methods = (["POST"]))
@cross_origin()
def madBlanks():
    text = request.form.get('text')
    sillyFactor = request.form.get('sillyness')
    story = autoMad.madBlanks(text,int(sillyFactor),wordGrabber.getPosDictionary(), ['pokemon'])
    storyDump = json.dumps(story)
    return story


app.run(host = "0.0.0.0") #, debug=True
