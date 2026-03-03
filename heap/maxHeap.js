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
}
