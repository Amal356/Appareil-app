export class Appareil {
  _id?: string;
  name: string;
  status: string;

  constructor(name: string, status: string, id?: string) {
    this.name = name;
    this.status = status;
    this._id = id;
  }
}
