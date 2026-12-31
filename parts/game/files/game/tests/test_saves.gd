extends Check
## Saves: what's written is what's read, and nonsense is refused. When the format
## changes, keep a real save of the old version here and check that it opens.


func _init() -> void:
	var path := "user://test_save.json"
	var g := Rules.new_game()
	Rules.pass_time(g, 12.25)
	Rules.press(g)
	ok(SaveFile.write(path, g), "a game is written")
	var back := SaveFile.read(path)
	ok(int(back.get("count", -1)) == 13 and is_equal_approx(float(back.get("seconds", 0)), 12.25), "and read back the same")
	Rules.pass_time(back, 1.0)
	ok(int(back.count) == 14, "and it goes on from there")
	for junk: String in ["", "hello", "[]", "{}", "{\"version\": 99}", "{\"version\": 1}"]:
		var file := FileAccess.open(path, FileAccess.WRITE)
		file.store_string(junk)
		file.close()
		ok(SaveFile.read(path).is_empty(), "'%s' isn't a save" % junk)
	DirAccess.remove_absolute(path)
	ok(SaveFile.read(path).is_empty(), "no file is no save")
	done("SAVES")
