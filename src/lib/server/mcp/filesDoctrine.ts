/** Rule 5 of the working doctrine: how a file the work depends on reaches its task. */
export const filesDoctrine = [
	'5. Files the work depends on go on the task, not only in the chat. A file on your own disk — a',
	'   screenshot, an export, or a file the person attached where your workspace keeps a copy —',
	'   goes through grant_task_upload: send it to the link with one HTTP PUT (up to 25 MB, full',
	'   quality), then record_task_upload. attach_file_to_task takes a sourceUrl for anything at a',
	'   public address (up to 25 MB); its contentBase64 is only for a few lines of text you have',
	'   just written. Never type an image or any other file out as base64: it arrives corrupted. A',
	'   file only the person holds — an image they pasted, which you can see but cannot pass on, or',
	'   one your own network will not let you send — they add themselves: call the tool',
	'   show_task_upload_box for the task, and a box appears in the conversation where they drop,',
	'   paste or choose it. Its answer carries a link that does the same wherever no box is drawn —',
	'   a scheduled chat or Claude Code — and there the link is what you give them.',
	'   Files for several tasks at once go in one box: show_chat_upload_box holds them all, then you',
	'   look at each (list_held_uploads, read_held_upload) and file it on its task with a line on',
	'   what it shows (file_held_upload). One on the wrong task moves with move_task_attachment.',
	'   Name each file for what it is and say what it shows.'
];
