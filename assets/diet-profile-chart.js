class DietProfileChart extends HTMLElement {
  constructor() {
    super();
    this.legend = JSON.parse(this.querySelector("script").textContent);
    this.customer_response = this.getAttribute("customer-response");
    this.conic_gradient = this.css_string(this.customer_response, this.legend);
    this.conic_outer_gradient = this.css_outer_string(
      this.customer_response,
      this.legend,
    );
  }

  connectedCallback() {
    this.setAttribute(
      "style",
      `--conic-gradient: ${this.conic_gradient}; --conic-outer-gradient: ${this.conic_outer_gradient};`,
    );
  }

  css_string(response, data) {
    const total_value = data.reduce((a, b) => a + b.value, 0);
    const convertToPercent = (num) => Math.round((num / total_value) * 100);
    const convertToDegrees = (num) => Math.round((num / 100) * 360);
    const css_string = data
      .reduce((items, item, index, array) => {
        items.push(item);
        item.count = item.count || 0;
        item.count += array[index - 1]?.count || item.count;
        item.start_value = array[index - 1]?.count ? array[index - 1].count : 0;
        item.end_value = item.count += item.value;
        item.start_percent = convertToPercent(item.start_value);
        item.end_percent = convertToPercent(item.end_value);
        item.start_degrees = convertToDegrees(item.start_percent);
        item.end_degrees = convertToDegrees(item.end_percent);
        return items;
      }, [])
      .map((chart, index) => {
        const { start_degrees, end_degrees, set } = chart;
        return ` var(--color-navy-${(index + 1) * 100}) ${start_degrees}deg ${end_degrees}deg`;
      })
      .join();
    return css_string;
  }

  css_outer_string(response, data) {
    const total_value = data.reduce((a, b) => a + b.value, 0);
    console.log(total_value);
    const convertToPercent = (num) => Math.round((num / total_value) * 100);
    const convertToDegrees = (num) => Math.round((num / 100) * 360);
    const css_string = data
      .reduce((items, item, index, array) => {
        items.push(item);
        item.count = item.count || 0;
        item.count += array[index - 1]?.count || item.count;
        item.start_value = array[index - 1]?.count ? array[index - 1].count : 0;
        item.end_value = item.count += item.value;
        item.start_percent = convertToPercent(item.start_value);
        item.end_percent = convertToPercent(item.end_value);
        item.start_degrees = convertToDegrees(item.start_percent);
        item.end_degrees = convertToDegrees(item.end_percent);
        return items;
      }, [])
      .map((chart, index) => {
        const { start_degrees, end_degrees, set } = chart;
        // console.log(set, response, start_degrees, end_degrees);
        // console.log(typeof set, typeof response);
        if (set === response) {
          return ` #008d9d ${start_degrees}deg ${end_degrees}deg`;
        }
        return ` #ffffff ${start_degrees}deg ${end_degrees}deg`;
      })
      .join();
    return css_string;
  }
}

customElements.define("diet-profile-chart", DietProfileChart);
