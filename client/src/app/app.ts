import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

interface CensusRecord {
  _id: string;
  year: number;
  censusTaker: string;
  householdSize: number;
  street: string;
  city: string;
  state: string;
  zipCode: string;
}

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  private readonly http = inject(HttpClient);
  protected readonly records = signal<CensusRecord[]>([]);
  protected readonly loading = signal(true);
  protected readonly error = signal('');

private readonly formBuilder = inject(FormBuilder).nonNullable;
private readonly requiredText = [Validators.required, Validators.pattern(/\S/)];

protected readonly form = this.formBuilder.group({
  year: [new Date().getFullYear(), [Validators.required, Validators.min(1)]],
  censusTaker: ['', this.requiredText],
  householdSize: [1, [Validators.required, Validators.min(0)]],
  street: ['', this.requiredText],
  city: ['', this.requiredText],
  state: ['', this.requiredText],
  zipCode: ['', this.requiredText]
});

protected readonly saving = signal(false);
protected readonly formMessage = signal('');
protected readonly formError = signal('');

protected readonly editingId = signal<string | null>(null);

protected startEdit(id: string): void {
  const record = this.records().find((item) => item._id === id);
  if (!record || this.saving()) return;

  this.editingId.set(id);
  this.form.reset(record);
  this.formMessage.set('');
  this.formError.set('');
}

protected cancelEdit(): void {
  if (this.saving()) return;

  this.editingId.set(null);
  this.form.reset();
  this.formMessage.set('');
  this.formError.set('');
}

protected saveRecord(): void {
  if (this.form.invalid || this.saving()) {
    this.form.markAllAsTouched();
    return;
  }

  const id = this.editingId();
  const values = this.form.getRawValue();

  this.saving.set(true);
  this.formError.set('');
  this.formMessage.set('');

  const request = id
    ? this.http.patch<CensusRecord>(`/api/census/${id}`, values)
    : this.http.post<CensusRecord>('/api/census', values);

  request.subscribe({
    next: (saved) => {
      this.records.update((records) =>
        id ? records.map((record) => record._id === id ? saved : record) : [...records, saved]
      );
      this.editingId.set(null);
      this.form.reset();
      this.formMessage.set(id ? 'Census record updated.' : 'Census record added.');
      this.saving.set(false);
    },
    error: () => {
      this.formError.set('Could not save the census record. Check the fields and try again.');
      this.saving.set(false);
    }
  });
}

protected readonly deleting = signal(false);

protected deleteRecord(id: string): void {
  if (this.saving() || this.deleting() || this.editingId()) return;

  const record = this.records().find((item) => item._id === id);
  if (!record) {
    this.formMessage.set('');
    this.formError.set('Choose a record to delete.');
    return;
  }

  if (!window.confirm(`Delete the census record for ${record.censusTaker}?`)) return;

  this.deleting.set(true);
  this.formMessage.set('');
  this.formError.set('');

  this.http.delete<void>(`/api/census/${id}`).subscribe({
    next: () => {
      this.records.update((records) => records.filter((item) => item._id !== id));
      this.formMessage.set(`Deleted the census record for ${record.censusTaker}.`);
      this.deleting.set(false);
    },
    error: () => {
      this.formError.set('Could not delete the selected record. Try again.');
      this.deleting.set(false);
    }
  });
}

  ngOnInit(): void {
    this.http.get<CensusRecord[]>('/api/census').subscribe({
      next: (records) => {
        this.records.set(records);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Could not load census records. Check that the Census API is running.');
        this.loading.set(false);
      }
    });
  }
}