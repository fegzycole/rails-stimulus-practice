import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
  static targets = ['checkbox', 'title'];

  connect() {
    this.updateTitleStyle();
  }

  toggle() {
    this.updateTitleStyle();
  }

  updateTitleStyle() {
    if (this.checkboxTarget.checked) {
      this.titleTarget.classList.add('line-through', 'text-gray-400');
    } else {
      this.titleTarget.classList.remove('line-through', 'text-gray-400');
    }
  }
}
