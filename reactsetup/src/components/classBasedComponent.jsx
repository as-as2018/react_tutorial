import React from "react";

export class ClassBasedComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      value: "",
    };
  }

  handleChange = (event) => {
    this.setState({ value: event.target.value });
  };

  render() {
    return (
      <div>
        <input
          type="text"
          value={this.state.value}
          onChange={this.handleChange}
          className="border-2 border-gray-300 p-2 rounded"
        />
        <p>{this.state.value}</p>
      </div>
    );
  }
}


