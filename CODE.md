# Repo structure

Follow this repository structure to be compatible with Github Pages

"""
    my-github-pages-repo/
    ├── index.html            <-- Mandatory entry file (must be lowercase)
    ├── about.html            <-- Additional pages (maps to ://site.com)
    ├── contact.html
    ├── README.md             <-- Describes your repository on GitHub
    ├── .gitignore            <-- Specifies untracked files to ignore
    └── assets/               <-- Folder for global styles and assets
        ├── css/
        │   └── styles.css
        ├── js/
        │   └── main.js
        └── images/
            └── logo.png
"""

# Objective

A plataform that you upload a markdown and it returns a pdf/pptx of an entire presentation based on the markdown presentation template.

## Markdown presentation template

### Title
"""
# Title
"""

### Subtitle
"""
## Subtitle
"""

### Text
"""
This is a sample text
"""

#### Strong text
"""
**This is a sample text**
"""

#### Italic text
"""
__This is a sample text__
"""

### List
"""
- item 1
- item 2
- item 3
"""
or
"""
1. item 1
2. item 2
3. item 3
"""

### Slide split
"""
slide one
---
slide two
"""

### Image
"""
![img](image_path1)
![img](image_path2)
![img](image_path3)
"""

# Rules

The first slide must be the intro with this structre:

"""
# title (center)
## subtitle (below center)
team names + project (page bottom center)
"""

The last slide must be the outro with this structure

"""
# Obrigado! (center)
## Alguma dúvida? (below center)
team names + project (page bottom center)
"""

## Positions
- The title of normal slides must organize themselves on the top left of the page ALWAYS.
- The subtitles of normal slides must be at the center left or right of the page.
- The images of normal slides must be at the center left or right of the page.
- The subtitles of normal slides must be at the center left or right of the page.
- The text of normal slides must be at the center left or right of the page below subtitles.
- The list of normal slides must be at the center left or right of the page below text (or between texts).
- If one slide the subtitle is on left and the image is on right. Then, in the next slide, the subtitle and image will swap their positions (the text and lists must follow the subtitle).

## Images

The width and lenght of the images must always be locked, although they might change the values (but still locked) if more than one image is added. The idea is to fit in a "polaroid" every new image and fit everything in a box at the position mentioned on the upper topic.

## Watermark & Pages

- All slides must have top left the following text in light grey "CEIA - HLAGyn"
- All slides must have bottom right the number of page in light grey

# Theme

- Titles must be blue in all slides white, subtitles must be a lighter blue in all slides white, text must be dark blue almost black in normal slides, the bottom text in intro and outro slides must be light grey, list must be dark blue not almost black in all slides white, background in all slides white.
- no outlines, no gradients, no extra info I didn`t ennumerate.

# OUTPUT IN PDF AND PPTX!!! NO PAGE LIMIT!!!