import cliSpinners from "cli-spinners";

const my = {
  trim(text) {
    if (typeof text !== "string") {
      throw new TypeError("my.trim expects a string");
    }
    let start = 0;
    let end = text.length - 1;
    while (start <= end && text[start] === " ") {
      start += 1;
    }
    while (end >= start && text[end] === " ") {
      end -= 1;
    }
    let result = "";
    for (let i = start; i <= end; i++) {
      result += text[i];
    }
    return result;
  },

  each(list, callback) {
    for (let i = 0; i < list.length; i++) {
      callback(list[i], i);
    }
  },

  printGacha(lines, attempt) {
    if (attempt < 4 && Math.random() >= 0.2) {
      throw new Error("Printer ink is empty.");
    }
    for (let i = 0; i < lines.length; i++) {
      console.log(lines[i]);
    }
  },

  sleep(ms) {
    return new Promise((resolve) => {
      setTimeout(resolve, ms);
    });
  },

  async showLoading(
    message = "Processing...",
    durationMs,
    spinnerName = "fish",
  ) {
    const spinner = cliSpinners[spinnerName];
    const endAt = Date.now() + durationMs;

    if (!process.stdout.isTTY) {
      await this.sleep(durationMs);
      return;
    }

    let frame = 0;
    while (Date.now() < endAt) {
      const mark = spinner.frames[frame % spinner.frames.length];
      process.stdout.write(`\r${mark} ${message} ${mark}`);
      frame += 1;
      await this.sleep(spinner.interval);
    }
    process.stdout.write("\r\x1b[K");
  },
};

export default my;
