# WebTechFinalProject
WebTechFinalProject of a responsive HTML website that covers some U.S. national parks.
Author: Justin Anderson

Overview:
Each park has information displayed in a general summary, a nickname, establishment year, 3 notable attractions, common wildlife, location, and common plants.
The fauna, geographic, and flora information are in a summary/details structure with an image as their cover, so if the user wants that information they can chose by clicking.
Park overview and attractions are articles as I felt I had the most to write for those and they wouldn't fit neatly into a summary/details assortment.
The three parks I included were Great Basin, Redwood National and State Parks, and Yellowstone. I wanted to have more than 2 (the minimum) just in case I didn't provide enough info for each.

JS implementations:
I implemented a dark/light mode first thinking that was all I was going to add for the requirement.
However in mobile testing I realized I did not like how my nav bar was static through out so I added a show/hide feature to that for mobile users.
I attempted to try and add a form of local storage (cache) for the repeat site visitors, but not sure if the tutorial I followed worked as I expected it to.
When testing with Lighthouse I didn't see much improvement with it added, but left it in just for more script.js code to help that requirement. 
Would like to explore caching systems more in-depth in the future for web design. 
This storage was useful for keeping dark/light that the user previously had set, but not for caching the larger images.

Image credits:
All images were found on the nps.gov website through their archives and gallery. I credited the photographers where I could, but they should all be free public use being from the archive.

File structure:
I had orignally had my files structure to be nested .js, nested .css, a resources folder, and then the index.html.
However, after rereading the project pdf I changed resources to images just to be safe. 
All images have been compressed, quality decreased to 70%, and formatted at webp files for consistency.
I also added a favicon .ico file that was also treated same as webp files. This was just a personal choice as I preferred having and icon on my tab over the default.

I have tested with Lighthouse and consistently score excellent in all categories.
W3C did not show any formatting errors within my html.

Running locally:
1) Install the entire repo.
2) Unzip and extract the file contents.
3) Open index.html

Running through the web & mobile:
1) Visit https://astr0jay.github.io/natural-world-explorer
I had several users test this as it was my biggest concern.

AI use:
I used AI to help me come up with my original page structure, but I think only a little bit of that stayed throughout the project. 
Most ended up getting scrapped. When I ran into error messages with Lighthouse I did ask the AI what they could possibly mean, because I could not decipher Lighthouse's UI and information. 
I also used AI to make the skeleton for my .css file. By this, I mean it formed each of the sections based on the content of my html file, but did not fill in any stylings or settings. 
I did have to change it a bit as I realized some were unneeded and others I made new sections for as I progressed, but each styling choice was made and typed by me. 
Not sure if this is an AI site, but I did use a hexadecimal color palette website for help with my color schemes. 
All information, images, and code I wrote and researched on my own. 
Lastly, I had an AI check to make sure I met all the project requirements with what I had finalized. 
It didn't tell me exactly how to fix each piece but only highlighted when requirements I had skipped over.
