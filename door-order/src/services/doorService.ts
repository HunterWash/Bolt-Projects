import { supabase } from '../lib/supabase';
import type { DoorOrder, DoorInspection } from '../types';

export const doorOrderService = {
  async getAll() {
    const { data, error } = await supabase
      .from('door_orders')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data as DoorOrder[];
  },

  async create(order: Omit<DoorOrder, 'id' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
      .from('door_orders')
      .insert([order])
      .select()
      .single();

    if (error) throw error;
    return data as DoorOrder;
  },

  async update(id: string, order: Partial<DoorOrder>) {
    const { data, error } = await supabase
      .from('door_orders')
      .update({ ...order, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data as DoorOrder;
  },

  async delete(id: string) {
    const { error } = await supabase
      .from('door_orders')
      .delete()
      .eq('id', id);

    if (error) throw error;
  }
};

export const doorInspectionService = {
  async getAll() {
    const { data, error } = await supabase
      .from('door_inspections')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data as DoorInspection[];
  },

  async create(inspection: Omit<DoorInspection, 'id' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
      .from('door_inspections')
      .insert([inspection])
      .select()
      .single();

    if (error) throw error;
    return data as DoorInspection;
  },

  async update(id: string, inspection: Partial<DoorInspection>) {
    const { data, error } = await supabase
      .from('door_inspections')
      .update({ ...inspection, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data as DoorInspection;
  },

  async delete(id: string) {
    const { error } = await supabase
      .from('door_inspections')
      .delete()
      .eq('id', id);

    if (error) throw error;
  }
};
