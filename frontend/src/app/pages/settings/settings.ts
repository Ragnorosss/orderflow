
import { Component, computed, signal } from '@angular/core';

interface WorkspaceSettings {
  companyName: string;
  contactEmail: string;
  currency: 'USD' | 'EUR' | 'PLN';
  autoConfirmOrders: boolean;
  lowStockThreshold: number;
  emailNotifications: boolean;
  lowStockAlerts: boolean;
  orderNotifications: boolean;
}

@Component({
  selector: 'app-settings',
  imports: [],
  templateUrl: './settings.html',
  styleUrl: './settings.scss',
})
export class Settings {
  private readonly initialSettings: WorkspaceSettings = {
    companyName: 'OrderFlow Store',
    contactEmail: 'admin@example.com',
    currency: 'USD',
    autoConfirmOrders: false,
    lowStockThreshold: 5,
    emailNotifications: true,
    lowStockAlerts: true,
    orderNotifications: true,
  };

  readonly saved = signal<WorkspaceSettings>({
    ...this.initialSettings,
  });

  readonly form = signal<WorkspaceSettings>({
    ...this.initialSettings,
  });

  readonly message = signal('');

  readonly hasChanges = computed(
    () => JSON.stringify(this.form()) !== JSON.stringify(this.saved()),
  );

  updateField<K extends keyof WorkspaceSettings>(
    field: K,
    value: WorkspaceSettings[K],
  ): void {
    this.form.update(current => ({
      ...current,
      [field]: value,
    }));

    this.message.set('');
  }

  saveChanges(): void {
    const value = this.form();

    if (
      !value.companyName.trim() ||
      !value.contactEmail.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.contactEmail) ||
      !Number.isInteger(value.lowStockThreshold) ||
      value.lowStockThreshold < 0
    ) {
      this.message.set('Please enter valid settings.');
      return;
    }

    const normalized = {
      ...value,
      companyName: value.companyName.trim(),
      contactEmail: value.contactEmail.trim(),
    };

    this.form.set({ ...normalized });
    this.saved.set({ ...normalized });
    this.message.set('Changes saved for this session.');
  }

  resetChanges(): void {
    this.form.set({ ...this.saved() });
    this.message.set('');
  }
}
