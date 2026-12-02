import "./nodata.css";

export function NoData() {
	const div = document.createElement("div");
	div.setAttribute("id", "error");

	div.innerHTML = `
        <p>
            <img src="/svg/error.svg" alt="" />
            <span>No data to show</span>
        </p>
        `;

	return div;
}
