class_name Rules
extends RefCounted
## The rules of the game: functions over one Dictionary, `g`, which is also the
## save (docs/SAVE_FORMAT.md). They need no screen, no clock and no file, so a
## test can play years in a moment. The screens ask the rules to change `g`, and
## never change it themselves.
##
## This is a placeholder: a number that grows by one a second, and by one for
## each press. Replace it with the game's own rules.


static func new_game() -> Dictionary:
	return {"version": SaveFile.VERSION, "seconds": 0.0, "count": 0, "presses": 0}


## Lets time pass. In whole seconds, so it's the same in one step or in many.
static func pass_time(g: Dictionary, seconds: float) -> void:
	var before := int(float(g.seconds))
	g.seconds = float(g.seconds) + maxf(seconds, 0.0)
	g.count = int(g.count) + int(float(g.seconds)) - before


static func press(g: Dictionary) -> void:
	g.presses = int(g.presses) + 1
	g.count = int(g.count) + 1
