class_name SaveFile
extends RefCounted
## One save: written, read and checked (docs/SAVE_FORMAT.md).

## Raise it when an older save can't be read as it is, and turn the old form
## into the new one in checked().
const VERSION := 1


## Written beside the old one first and then put in its place, so a crash never
## leaves half a save.
static func write(path: String, g: Dictionary) -> bool:
	DirAccess.make_dir_recursive_absolute(path.get_base_dir())
	var file := FileAccess.open(path + ".tmp", FileAccess.WRITE)
	if file == null:
		push_error("Can't write %s (error %d)" % [path, FileAccess.get_open_error()])
		return false
	var stored := file.store_string(JSON.stringify(g, "", false, true)) and file.get_error() == OK
	file.close()
	if not stored:
		DirAccess.remove_absolute(path + ".tmp")
		return false
	return DirAccess.rename_absolute(path + ".tmp", path) == OK


## {} when there is no file, or it isn't a save this version can open.
static func read(path: String) -> Dictionary:
	if not FileAccess.file_exists(path):
		return {}
	var parser := JSON.new()
	if parser.parse(FileAccess.get_file_as_string(path)) != OK or typeof(parser.data) != TYPE_DICTIONARY:
		return {}
	return checked(parser.data)


static func checked(g: Dictionary) -> Dictionary:
	var version := int(g.get("version", 0))
	if version < 1 or version > VERSION:
		return {}
	for key: String in Rules.new_game():
		if not g.has(key):
			return {}
	return g
