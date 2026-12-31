extends Node
## Opens the game the way a player does, with everything running. A script error
## in any screen shows up in the output, and tools/game-tests.ts fails on it.


func _ready() -> void:
	Saves.path = "user://test_smoke/now.json"
	Game.g = Rules.new_game()
	var main: Control = load("res://scenes/main.tscn").instantiate()
	add_child(main)
	await get_tree().process_frame
	var before := int(Game.g.count)
	main.button.pressed.emit()
	await get_tree().process_frame
	var pressed: bool = int(Game.g.presses) == 1 and int(Game.g.count) > before and main.number.text == str(int(Game.g.count))
	Game.keep()
	var saved: bool = int(Saves.open().get("presses", 0)) == 1
	DirAccess.remove_absolute(Saves.path)
	print("SMOKE OK" if pressed and saved else "SMOKE FAILED (pressed %s, saved %s)" % [pressed, saved])
	get_tree().quit(0 if pressed and saved else 1)
