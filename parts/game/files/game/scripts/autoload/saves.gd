extends Node
## Where the save is. In a browser, user:// is the browser's own storage, and
## every Godot game at the same web address shares it: so this game keeps to a
## folder with its own name.

var path := "user://REPO-NAME/now.json"


func save(g: Dictionary) -> void:
	g.saved_at = Time.get_unix_time_from_system()
	SaveFile.write(path, g)


func open() -> Dictionary:
	return SaveFile.read(path)
