
import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Alert,
  Platform,
  ActivityIndicator,
} from 'react-native';
import * as FileSystem from 'expo-file-system/legacy';

const NOTES_NAME = 'notes.json';
const BACKUP_NAME = 'notes_backup.json';
const WEB_NOTES_KEY = 'thien_notes_json';
const WEB_BACKUP_KEY = 'thien_notes_backup_json';

const CATEGORIES = ['Học tập', 'Công việc', 'Cá nhân', 'Ý tưởng'];

const COLORS = {
  bg: '#081626',
  card: '#152A40',
  input: '#203850',
  border: '#304B64',
  white: '#FFFFFF',
  muted: '#A5BCD1',
  green: '#55DFC0',
  blue: '#5CB8FF',
  red: '#FF8598',
};

const SAMPLE_NOTES = [
  ['Ôn tập React Native', 'Ôn lại useState, useEffect và FlatList.', 'Học tập'],
  ['Bài tập NodeJS', 'Hoàn thiện bài Express và MongoDB.', 'Học tập'],
  ['Học JavaScript', 'Luyện tập hàm, mảng và object.', 'Học tập'],
  ['Kiểm tra ứng dụng', 'Kiểm thử tính năng thêm, sửa, xóa.', 'Học tập'],
  ['Kế hoạch tuần', 'Hoàn thành các công việc trong tuần.', 'Công việc'],
  ['Báo cáo dự án', 'Chuẩn bị nội dung báo cáo.', 'Công việc'],
  ['Danh sách cần làm', 'Kiểm tra tiến độ các nhiệm vụ.', 'Công việc'],
  ['Đọc sách', 'Dành thời gian đọc sách mỗi ngày.', 'Cá nhân'],
  ['Mục tiêu cá nhân', 'Học thêm một kỹ năng mới.', 'Cá nhân'],
  ['Ý tưởng ứng dụng', 'Xây dựng sổ tay có sao lưu dữ liệu.', 'Ý tưởng'],
];

function validNotes(value) {
  return (
    Array.isArray(value) &&
    value.every(
      (n) =>
        n &&
        typeof n.id === 'string' &&
        typeof n.title === 'string' &&
        typeof n.content === 'string' &&
        typeof n.category === 'string' &&
        CATEGORIES.includes(n.category) &&
        typeof n.updatedAt === 'string'
    ) &&
    new Set(value.map((n) => n.id)).size === value.length
  );
}

function filePath(name) {
  return FileSystem.documentDirectory + name;
}

async function readJSON(name) {
  let raw;

  if (Platform.OS === 'web') {
    const key = name === NOTES_NAME ? WEB_NOTES_KEY : WEB_BACKUP_KEY;
    raw = window.localStorage.getItem(key);
    if (raw === null) return null;
  } else {
    const uri = filePath(name);
    const info = await FileSystem.getInfoAsync(uri);
    if (!info.exists) return null;
    raw = await FileSystem.readAsStringAsync(uri);
  }

  const data = JSON.parse(raw);

  if (!validNotes(data)) {
    throw new Error('Dữ liệu JSON không hợp lệ.');
  }

  return data;
}

async function writeJSON(name, data) {
  if (!validNotes(data)) {
    throw new Error('Danh sách ghi chú không hợp lệ.');
  }

  const text = JSON.stringify(data, null, 2);

  if (Platform.OS === 'web') {
    const key = name === NOTES_NAME ? WEB_NOTES_KEY : WEB_BACKUP_KEY;
    window.localStorage.setItem(key, text);
  } else {
    await FileSystem.writeAsStringAsync(filePath(name), text);
  }
}

function formatDate(value) {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleString('vi-VN');
}

function makeId() {
  return (
    'NOTE-' +
    Date.now().toString(36) +
    '-' +
    Math.random().toString(36).slice(2, 7)
  );
}

function AppButton({ label, onPress, color, outline, disabled }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[
        styles.button,
        {
          backgroundColor: outline ? 'transparent' : color || COLORS.green,
          borderColor: color || COLORS.green,
          opacity: disabled ? 0.5 : 1,
        },
      ]}
    >
      <Text
        style={[
          styles.buttonText,
          { color: outline ? color || COLORS.green : '#082035' },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

function NoteCard({ item, onEdit, onDelete }) {
  return (
    <View style={styles.noteCard}>
      <View style={styles.noteTop}>
        <Text style={styles.noteTitle}>{item.title}</Text>
        <Text style={styles.noteCategory}>{item.category}</Text>
      </View>

      <Text style={styles.noteContent}>{item.content}</Text>

      <Text style={styles.noteMeta}>Mã: {item.id}</Text>
      <Text style={styles.noteMeta}>
        Cập nhật: {formatDate(item.updatedAt)}
      </Text>

      <View style={styles.actions}>
        <Pressable
          onPress={() => onEdit(item)}
          style={[styles.smallButton, { backgroundColor: '#275B83' }]}
        >
          <Text style={styles.smallButtonText}>✎ Sửa</Text>
        </Pressable>

        <Pressable
          onPress={() => onDelete(item)}
          style={[styles.smallButton, { backgroundColor: '#643443' }]}
        >
          <Text style={styles.smallButtonText}>✕ Xóa</Text>
        </Pressable>
      </View>
    </View>
  );
}

export default function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Học tập');
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('Tất cả');
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  function notify(text) {
    setMessage(text);
  }

  function clearForm() {
    setTitle('');
    setContent('');
    setCategory('Học tập');
    setEditingId(null);
  }

  useEffect(() => {
    async function loadNotes() {
      try {
        const data = await readJSON(NOTES_NAME);

        if (data === null) {
          await writeJSON(NOTES_NAME, []);
          setNotes([]);
          notify('Đã tạo notes.json mới.');
        } else {
          setNotes(data);
          notify('Đã đọc dữ liệu thành công.');
        }
      } catch (error) {
        notify('Lỗi đọc tệp: ' + error.message);
      } finally {
        setLoading(false);
      }
    }

    loadNotes();
  }, []);

  async function saveList(nextNotes, successText) {
    if (busy) return false;

    setBusy(true);

    try {
      await writeJSON(NOTES_NAME, nextNotes);
      setNotes(nextNotes);
      notify(successText);
      return true;
    } catch (error) {
      notify('Lỗi lưu tệp: ' + error.message);
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function saveNote() {
    if (busy) return;

    const name = title.trim();
    const body = content.trim();

    if (!name || !body) {
      notify('Vui lòng nhập tiêu đề và nội dung.');
      return;
    }

    const updatedAt = new Date().toISOString();
    let nextNotes;

    if (editingId) {
      nextNotes = notes.map((item) =>
        item.id === editingId
          ? {
              ...item,
              title: name,
              content: body,
              category,
              updatedAt,
            }
          : item
      );
    } else {
      const newNote = {
        id: makeId(),
        title: name,
        content: body,
        category,
        updatedAt,
      };

      nextNotes = [newNote, ...notes];
    }

    const success = await saveList(
      nextNotes,
      editingId ? 'Đã cập nhật ghi chú.' : 'Đã thêm ghi chú.'
    );

    if (success) clearForm();
  }

  function editNote(item) {
    setEditingId(item.id);
    setTitle(item.title);
    setContent(item.content);
    setCategory(item.category);
    notify('Đang chỉnh sửa: ' + item.title);
  }

  function confirmAction(heading, detail, action) {
    if (Platform.OS === 'web') {
      if (window.confirm(detail)) action();
      return;
    }

    Alert.alert(heading, detail, [
      { text: 'Hủy', style: 'cancel' },
      {
        text: 'Đồng ý',
        style: 'destructive',
        onPress: action,
      },
    ]);
  }

  function deleteNote(item) {
    confirmAction(
      'Xóa ghi chú',
      'Bạn muốn xóa "' + item.title + '"?',
      async () => {
        const next = notes.filter((n) => n.id !== item.id);
        const success = await saveList(next, 'Đã xóa ghi chú.');

        if (success && editingId === item.id) {
          clearForm();
        }
      }
    );
  }

  async function createSamples() {
    const now = Date.now();

    const samples = SAMPLE_NOTES.map((item, index) => ({
      id: 'MAU-' + (index + 1).toString().padStart(2, '0'),
      title: item[0],
      content: item[1],
      category: item[2],
      updatedAt: new Date(now - index * 60000).toISOString(),
    }));

    // Giữ các ghi chú cá nhân không trùng mã.
    const personal = notes.filter(
      (n) => !samples.some((sample) => sample.id === n.id)
    );

    await saveList(
      [...samples, ...personal],
      'Đã tạo đủ 10 ghi chú mẫu.'
    );
  }

  async function backupNotes() {
    if (busy) return;

    setBusy(true);

    try {
      // Đọc từ tệp chính để sao lưu dữ liệu đã lưu thật.
      const current = await readJSON(NOTES_NAME);
      const data = current === null ? [] : current;

      await writeJSON(BACKUP_NAME, data);
      notify('Sao lưu thành công: notes_backup.json');
    } catch (error) {
      notify('Lỗi sao lưu: ' + error.message);
    } finally {
      setBusy(false);
    }
  }

  function restoreNotes() {
    confirmAction(
      'Khôi phục dữ liệu',
      'Thay ghi chú hiện tại bằng bản sao lưu?',
      async () => {
        if (busy) return;

        setBusy(true);

        try {
          const backup = await readJSON(BACKUP_NAME);

          if (backup === null) {
            notify('Chưa có tệp notes_backup.json.');
            return;
          }

          await writeJSON(NOTES_NAME, backup);
          setNotes(backup);
          clearForm();

          notify('Khôi phục thành công ' + backup.length + ' ghi chú.');
        } catch (error) {
          notify('Lỗi khôi phục: ' + error.message);
        } finally {
          setBusy(false);
        }
      }
    );
  }

  function deleteAll() {
    confirmAction(
      'Xóa toàn bộ',
      'Xóa toàn bộ ghi chú hiện tại? Bản sao lưu vẫn được giữ.',
      async () => {
        const success = await saveList([], 'Đã xóa toàn bộ ghi chú.');
        if (success) clearForm();
      }
    );
  }

  const filteredNotes = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return notes.filter((note) => {
      const matchCategory =
        filter === 'Tất cả' || note.category === filter;

      const matchText =
        !keyword ||
        note.title.toLowerCase().includes(keyword) ||
        note.content.toLowerCase().includes(keyword) ||
        note.id.toLowerCase().includes(keyword);

      return matchCategory && matchText;
    });
  }, [notes, search, filter]);

  const stats = useMemo(
    () =>
      CATEGORIES.map((name) => ({
        name,
        count: notes.filter((item) => item.category === name).length,
      })),
    [notes]
  );

  const header = (
    <View>
      <View style={styles.hero}>
        <Text style={styles.logo}>📓</Text>
        <Text style={styles.kicker}>PERSONAL NOTEBOOK</Text>
        <Text style={styles.title}>THIÊN NOTEBOOK</Text>
        <Text style={styles.subtitle}>Lưu giữ mọi ý tưởng của bạn</Text>
        <Text style={styles.owner}>Rah Lan Thiên · CD-CNTT18A</Text>
      </View>

      <View style={styles.panel}>
        <Text style={styles.sectionTitle}>THỐNG KÊ GHI CHÚ</Text>
        <Text style={styles.total}>{notes.length}</Text>
        <Text style={styles.muted}>Tổng số ghi chú</Text>

        <View style={styles.statsGrid}>
          {stats.map((item) => (
            <View key={item.name} style={styles.statBox}>
              <Text style={styles.statNumber}>{item.count}</Text>
              <Text style={styles.statLabel}>{item.name}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.panel}>
        <Text style={styles.sectionTitle}>
          {editingId ? 'CHỈNH SỬA GHI CHÚ' : 'THÊM GHI CHÚ MỚI'}
        </Text>

        <Text style={styles.fieldLabel}>Tiêu đề</Text>
        <TextInput
          style={styles.input}
          placeholder="Nhập tiêu đề ghi chú"
          placeholderTextColor={COLORS.muted}
          value={title}
          onChangeText={setTitle}
        />

        <Text style={styles.fieldLabel}>Nội dung</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Nhập nội dung..."
          placeholderTextColor={COLORS.muted}
          value={content}
          onChangeText={setContent}
          multiline
          textAlignVertical="top"
        />

        <Text style={styles.fieldLabel}>Danh mục</Text>
        <View style={styles.chipRow}>
          {CATEGORIES.map((name) => (
            <Pressable
              key={name}
              style={[
                styles.chip,
                category === name && styles.chipActive,
              ]}
              onPress={() => setCategory(name)}
            >
              <Text
                style={[
                  styles.chipText,
                  category === name && styles.chipTextActive,
                ]}
              >
                {name}
              </Text>
            </Pressable>
          ))}
        </View>

        <AppButton
          label={editingId ? '✓ Cập nhật ghi chú' : '+ Thêm ghi chú'}
          onPress={saveNote}
          disabled={busy}
        />

        {editingId && (
          <AppButton
            label="Hủy chỉnh sửa"
            onPress={clearForm}
            outline
          />
        )}
      </View>

      <View style={styles.panel}>
        <Text style={styles.sectionTitle}>SAO LƯU & KHÔI PHỤC</Text>

        <AppButton
          label="✦ Tạo 10 ghi chú mẫu"
          onPress={createSamples}
          color={COLORS.blue}
          disabled={busy}
        />

        <View style={styles.actionGrid}>
          <View style={styles.actionCell}>
            <AppButton
              label="Sao lưu"
              onPress={backupNotes}
              color={COLORS.green}
              disabled={busy}
            />
          </View>

          <View style={styles.actionCell}>
            <AppButton
              label="Khôi phục"
              onPress={restoreNotes}
              color={COLORS.blue}
              disabled={busy}
            />
          </View>
        </View>

        <AppButton
          label="Xóa toàn bộ ghi chú"
          onPress={deleteAll}
          color={COLORS.red}
          outline
          disabled={busy}
        />

        <Text style={styles.help}>
          {Platform.OS === 'web'
            ? 'Chế độ Web: lưu thử bằng localStorage.'
            : 'Tệp chính: notes.json · Sao lưu: notes_backup.json'}
        </Text>
      </View>

      <View style={styles.panel}>
        <Text style={styles.sectionTitle}>TÌM KIẾM GHI CHÚ</Text>

        <TextInput
          style={styles.input}
          placeholder="Tìm tiêu đề, nội dung hoặc mã..."
          placeholderTextColor={COLORS.muted}
          value={search}
          onChangeText={setSearch}
        />

        <View style={styles.chipRow}>
          {['Tất cả', ...CATEGORIES].map((name) => (
            <Pressable
              key={name}
              style={[
                styles.chip,
                filter === name && styles.chipActive,
              ]}
              onPress={() => setFilter(name)}
            >
              <Text
                style={[
                  styles.chipText,
                  filter === name && styles.chipTextActive,
                ]}
              >
                {name}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      {!!message && (
        <View style={styles.messageBox}>
          <Text style={styles.message}>{message}</Text>
        </View>
      )}

      <Text style={styles.listTitle}>
        DANH SÁCH GHI CHÚ ({filteredNotes.length})
      </Text>
    </View>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.loading}>
        <ActivityIndicator size="large" color={COLORS.green} />
        <Text style={styles.muted}>Đang đọc notes.json...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />

      <FlatList
        data={filteredNotes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <NoteCard
            item={item}
            onEdit={editNote}
            onDelete={deleteNote}
          />
        )}
        ListHeaderComponent={header}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>📝</Text>
            <Text style={styles.emptyText}>Chưa có ghi chú phù hợp.</Text>
          </View>
        }
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        ListFooterComponent={
          <Text style={styles.footer}>
            THIÊN NOTEBOOK · Expo FileSystem
          </Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  loading: {
    flex: 1,
    backgroundColor: COLORS.bg,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  container: {
    width: '100%',
    maxWidth: 700,
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingBottom: 35,
  },
  hero: {
    alignItems: 'center',
    paddingTop: 30,
    paddingBottom: 25,
  },
  logo: {
    fontSize: 44,
    marginBottom: 12,
  },
  kicker: {
    color: COLORS.green,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 3,
  },
  title: {
    color: COLORS.white,
    fontSize: 25,
    fontWeight: '900',
    marginTop: 8,
    textAlign: 'center',
  },
  subtitle: {
    color: COLORS.muted,
    fontSize: 13,
    marginTop: 7,
    textAlign: 'center',
  },
  owner: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 12,
  },
  panel: {
    backgroundColor: COLORS.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    marginBottom: 15,
  },
  sectionTitle: {
    color: COLORS.green,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 15,
  },
  total: {
    color: COLORS.white,
    fontSize: 36,
    fontWeight: '900',
    textAlign: 'center',
  },
  muted: {
    color: COLORS.muted,
    fontSize: 12,
    textAlign: 'center',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 15,
  },
  statBox: {
    width: '48%',
    flexGrow: 1,
    backgroundColor: COLORS.input,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  statNumber: {
    color: COLORS.green,
    fontSize: 23,
    fontWeight: '800',
  },
  statLabel: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 5,
  },
  fieldLabel: {
    color: COLORS.white,
    fontSize: 13,
    marginBottom: 8,
    fontWeight: '600',
  },
  input: {
    color: COLORS.white,
    backgroundColor: COLORS.input,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 11,
    paddingHorizontal: 13,
    paddingVertical: 12,
    fontSize: 15,
    marginBottom: 15,
  },
  textArea: {
    minHeight: 100,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  chip: {
    backgroundColor: COLORS.input,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  chipActive: {
    backgroundColor: COLORS.green,
    borderColor: COLORS.green,
  },
  chipText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '600',
  },
  chipTextActive: {
    color: '#082035',
    fontWeight: '800',
  },
  button: {
    borderWidth: 1,
    borderRadius: 11,
    paddingVertical: 13,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 9,
  },
  buttonText: {
    fontSize: 13,
    fontWeight: '800',
    textAlign: 'center',
  },
  actionGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  actionCell: {
    flex: 1,
  },
  help: {
    fontSize: 11,
    color: COLORS.muted,
    textAlign: 'center',
    marginTop: 8,
  },
  messageBox: {
    borderWidth: 1,
    borderColor: COLORS.green,
    borderRadius: 12,
    padding: 12,
    marginBottom: 18,
    backgroundColor: '#123A3D',
  },
  message: {
    color: COLORS.green,
    fontSize: 13,
    textAlign: 'center',
  },
  listTitle: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 13,
  },
  noteCard: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    padding: 15,
    marginBottom: 12,
  },
  noteTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8,
  },
  noteTitle: {
    color: COLORS.white,
    fontWeight: '800',
    fontSize: 16,
    flex: 1,
  },
  noteCategory: {
    color: COLORS.green,
    fontSize: 11,
    fontWeight: '700',
  },
  noteContent: {
    color: '#D7E4F0',
    fontSize: 13,
    lineHeight: 21,
    marginTop: 10,
    marginBottom: 12,
  },
  noteMeta: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 3,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 15,
  },
  smallButton: {
    flex: 1,
    padding: 11,
    borderRadius: 9,
    alignItems: 'center',
  },
  smallButtonText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: 13,
  },
  empty: {
    padding: 25,
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: 14,
  },
  emptyIcon: {
    fontSize: 32,
    marginBottom: 10,
  },
  emptyText: {
    color: COLORS.muted,
    textAlign: 'center',
  },
  footer: {
    textAlign: 'center',
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 20,
    marginBottom: 20,
  },
});
