extends Node
## The running game: its state `g` and the clock. Screens read `g`, call the
## rules through act(), and draw again when `changed` says so.

signal changed

const SAVE_EVERY := 30.0

var g: Dictionary = {}

var _last := 0.0
var _since_save := 0.0


func _ready() -> void:
	g = Saves.open()
	if g.is_empty():
		g = Rules.new_game()
	# The time since the last save is played at once, also after a closed tab.
	_last = float(g.get("saved_at", Time.get_unix_time_from_system()))


## By the real clock, not by the frames: a hidden browser tab draws none.
func _process(_delta: float) -> void:
	var now := Time.get_unix_time_from_system()
	var gone := now - _last
	_last = now
	var before: int = int(g.count)
	Rules.pass_time(g, gone)
	if int(g.count) != before:
		changed.emit()
	_since_save += maxf(gone, 0.0)
	if _since_save >= SAVE_EVERY:
		keep()


func act(rule: Callable) -> void:
	rule.call(g)
	changed.emit()


func keep() -> void:
	_since_save = 0.0
	Saves.save(g)


func _notification(what: int) -> void:
	if g.is_empty():
		return
	if what in [NOTIFICATION_WM_CLOSE_REQUEST, NOTIFICATION_APPLICATION_PAUSED, NOTIFICATION_APPLICATION_FOCUS_OUT]:
		keep()
