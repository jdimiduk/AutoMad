import asyncio
from googletrans import Translator

from soupPourer import getPage


async def translate_text(text):
    async with Translator() as translator:
        result = await translator.translate(text, dest='la')
        return result

def translatePage(url,sillyFactor):
    milk = getPage(url)
    #print(asyncio.run(translate_text('light')).text)
    #i = 1
    for line in milk.body.find_all(string=True):
        #print(line)
        #print(type(line))
        line.replace_with(asyncio.run(translate_text(milk)))
        ##print(line)
        #break
        #i=i+1
        #if i==2:
        #    break
    stringCheese = str(milk)
    return stringCheese