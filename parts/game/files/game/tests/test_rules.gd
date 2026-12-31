extends Check
## The rules, without a screen.


func _init() -> void:
	var once := Rules.new_game()
	Rules.pass_time(once, 100.0)
	var often := Rules.new_game()
	for i in 200:
		Rules.pass_time(often, 0.5)
	ok(int(once.count) == 100 and int(often.count) == 100, "a hundred seconds count the same in one step or in many")
	Rules.pass_time(once, -50.0)
	ok(int(once.count) == 100, "a clock that goes back does no harm")
	Rules.press(once)
	ok(int(once.count) == 101 and int(once.presses) == 1, "a press adds one")
	done("RULES")
