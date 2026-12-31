extends Control
## The first screen: a placeholder that shows the count and a button. It only
## reads Game.g and asks the rules for changes. Texts go through tr(), so they
## can be translated later.

var number: Label
var button: Button


func _ready() -> void:
	var box := VBoxContainer.new()
	box.set_anchors_and_offsets_preset(PRESET_FULL_RECT, PRESET_MODE_MINSIZE, 24)
	box.alignment = BoxContainer.ALIGNMENT_CENTER
	box.add_theme_constant_override("separation", 24)
	add_child(box)
	number = Label.new()
	number.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	number.add_theme_font_size_override("font_size", 48)
	box.add_child(number)
	button = Button.new()
	button.text = tr("Press me")
	button.custom_minimum_size.y = 56
	button.pressed.connect(Game.act.bind(Rules.press))
	box.add_child(button)
	Game.changed.connect(_show)
	_show()


func _show() -> void:
	number.text = str(int(Game.g.count))
