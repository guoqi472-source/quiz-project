export default function sanitiseInput(input) {
	if ( !input ) {
		return "";
	}

	return input.trim().replace(/\s+/g, " ");
}