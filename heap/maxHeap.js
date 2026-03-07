export class MaxHeap {
  constructor() {
    this.data = [];
  }

  parentIndex(i) {
    return Math.floor((i - 1) / 2);
  }

  insert(value) {
    this.data.push(value);
    this.bubleUp(this.data.length - 1);
  }

  bubleUp(i) {
    //while we are not at the root

    while (i > 0) {
      const p = this.parentIndex(i);

      if (this.data[p] >= this.data[i]) {
        break;
      }

      // otherwise swap the children with parent
      [this.data[p], this.data[i]] = [this.data[i], this.data[p]];

      // move up to the parent position
      i = p;
    }
  }

  delete() {
    if (this.data.length === 0) {
      return null;
    }

    if (this.data.length === 1) {
      return this.data.pop();
    }

    const maxValue = this.data[0];

    this.data[0] = this.data.pop();

    let i = 0;
    const length = this.data.length;

    while (true) {
      const leftChildIndex = 2 * i + 1;
      const rightChildIndex = 2 * i + 2;

      let largestIndex = i;

      if (
        leftChildIndex < length &&
        this.data[leftChildIndex] > this.data[largestIndex]
      ) {
        largestIndex = leftChildIndex;
      }

      if (
        rightChildIndex < length &&
        this.data[rightChildIndex] > this.data[largestIndex]
      ) {
        largestIndex = rightChildIndex;
      }

      if (largestIndex === i) {
        break;
      }

      [this.data[i], this.data[largestIndex]] = [
        this.data[largestIndex],
        this.data[i],
      ];
      i = largestIndex;
    }

    return maxValue;
  }
}
