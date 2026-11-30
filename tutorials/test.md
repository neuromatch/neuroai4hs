---
title: "Test Srolly"
layout: scrolly
site:
  hide_outline: true
kernelspec:
  name: python3
  display_name: Python 3
---

:::{step} hero
:kicker: neuromatch academy
:::
# *Demo of how to build scrolly content*

## Some more content to display on the hero

### Next line of intro


:::{step}
:section: Basics
:kicker: First Card
:::
Text for the first card.

:::{stage}
:style: list
1. Shown on the stage as a chip
2. Another chip
:::

:::{step}
:section: Basics
:kicker: Second Card
:::
Text for the second card.

:::{step}
:section: Code
:kicker: Third Card
:::
Text for the third card.

```{code-cell} python
###################################################################
## Fill out the following then remove
raise NotImplementedError("Student exercise: need to implement print")
###################################################################
print(...)
```

:::{nma-solution}
```python
print("hello world")
```
:::


:::{step}
:section: Code
:kicker: Fourth Card
:::
Text for the fourth card.


:::{step} hero
:kicker: The end
:::
# *Thats all folks!*
