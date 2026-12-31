class_name Check
extends SceneTree
## What the tests share. A test extends it, calls ok() for each thing it checks,
## and done() at the end: tools/game-tests.ts looks for "<NAME> OK".

var _failed := 0


func ok(good: bool, what: String) -> void:
	print("  ok    " if good else "  FAIL  ", what)
	if not good:
		_failed += 1


func done(title: String) -> void:
	print("%s OK" % title if _failed == 0 else "%s FAILED (%d)" % [title, _failed])
	quit(0 if _failed == 0 else 1)
