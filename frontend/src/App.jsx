import { useEffect, useState } from 'react';

export default function App() {
  const [data, setData] = useState({ groups: [], students: [], submissions: [] });
  const [docTitle, setDocTitle] = useState('');
  const [fileType, setFileType] = useState('PDF');
  const [statusMsg, setStatusMsg] = useState('');

  const loadData = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/dashboard');
      const json = await res.json();
      setData(json);
    } catch (err) {
      setStatusMsg('Backend connection error: Make sure server.js is running.');
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAddSubmission = async (e) => {
    e.preventDefault();
    if (!docTitle.trim()) return;

    const res = await fetch('http://localhost:5000/api/submissions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        group_id: '23-KS-BSIT-00',
        doc_title: docTitle,
        file_type: fileType,
        file_path: `/uploads/${docTitle.toLowerCase().replace(/\s+/g, '_')}.${fileType.toLowerCase()}`
      })
    });

    if (res.ok) {
      setDocTitle('');
      setStatusMsg('New record committed to Oracle 21c Database (XEPDB1)!');
      loadData();
    }
  };

  const group = data.groups[0];

  return (
    <div style={{ minHeight: '100vh', background: '#f0fdf4', padding: '32px 20px', color: '#064e3b' }}>
      <div style={{ maxWidth: '960px', margin: '0 auto' }}>
        
        {/* Top Hero Banner */}
        <header style={{
          background: 'linear-gradient(135deg, #064e3b 0%, #059669 100%)',
          color: '#ffffff',
          padding: '32px',
          borderRadius: '16px',
          boxShadow: '0 10px 25px -5px rgba(6, 78, 59, 0.25)',
          marginBottom: '28px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
            <span style={{
              background: 'rgba(255, 255, 255, 0.2)',
              color: '#ffffff',
              padding: '6px 14px',
              borderRadius: '20px',
              fontSize: '12px',
              fontWeight: '700',
              letterSpacing: '0.5px'
            }}>
              ● ORACLE 21c XE • XEPDB1 • LIVE CONNECTION
            </span>
            <span style={{ color: '#d1fae5', fontSize: '13px', fontWeight: '600' }}>
              Course: DI-324L Database Administration
            </span>
          </div>

          <h1 style={{
            color: '#ffffff',
            fontSize: '28px',
            fontWeight: '800',
            lineHeight: '1.35',
            margin: '16px 0 8px'
          }}>
            FYP Management Portal
          </h1>
          <p style={{ color: '#ecfdf5', fontSize: '15px', margin: 0 }}>
            Govt. Graduate College Sheikhupura — Department of Computer Science & IT
          </p>
        </header>

        {/* Project Overview Card */}
        {group && (
          <section style={{
            background: '#ffffff',
            border: '1px solid #bbf7d0',
            borderLeft: '6px solid #059669',
            padding: '24px',
            borderRadius: '14px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.04)',
            marginBottom: '24px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '10px' }}>
              <h2 style={{ margin: 0, color: '#064e3b', fontSize: '21px' }}>
                {group.PROJECT_TITLE} <span style={{ color: '#059669', fontSize: '16px' }}>({group.GROUP_ID})</span>
              </h2>
              <span style={{
                background: '#059669',
                color: '#ffffff',
                padding: '5px 14px',
                borderRadius: '20px',
                fontWeight: '700',
                fontSize: '12px',
                letterSpacing: '0.5px'
              }}>
                ✓ {group.STATUS}
              </span>
            </div>
            <p style={{ color: '#374151', lineHeight: '1.6', margin: '0 0 16px' }}>{group.PROJECT_SUMMARY}</p>
            <div style={{
              display: 'flex',
              gap: '24px',
              flexWrap: 'wrap',
              background: '#ecfdf5',
              padding: '12px 16px',
              borderRadius: '8px',
              fontSize: '14px',
              color: '#065f46'
            }}>
              <span><strong>Supervisor:</strong> {group.SUPERVISOR_NAME}</span>
              <span><strong>Class:</strong> {group.CLASS_NAME}</span>
              <span><strong>Total Members:</strong> {data.students.length} Students</span>
            </div>
          </section>
        )}

        {/* Group Members Table Card */}
        <section style={{
          background: '#ffffff',
          border: '1px solid #bbf7d0',
          padding: '24px',
          borderRadius: '14px',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.04)',
          marginBottom: '24px'
        }}>
          <h3 style={{ margin: '0 0 16px', color: '#064e3b', fontSize: '18px' }}>
            Registered Group Members <span style={{ fontSize: '13px', color: '#059669', fontWeight: 'normal' }}>(Table: STUDENTS)</span>
          </h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ background: '#065f46', color: '#ffffff' }}>
                  <th style={{ padding: '12px 16px', borderTopLeftRadius: '8px' }}>Roll No</th>
                  <th style={{ padding: '12px 16px' }}>Full Name</th>
                  <th style={{ padding: '12px 16px', borderTopRightRadius: '8px' }}>Institutional Email</th>
                </tr>
              </thead>
              <tbody>
                {data.students.map((s, index) => (
                  <tr key={s.STUDENT_ID} style={{
                    background: index % 2 === 0 ? '#ffffff' : '#f0fdf4',
                    borderBottom: '1px solid #d1fae5'
                  }}>
                    <td style={{ padding: '12px 16px', fontWeight: '600', color: '#047857' }}>{s.ROLL_NO}</td>
                    <td style={{ padding: '12px 16px', fontWeight: '700', color: '#111827' }}>{s.FULL_NAME}</td>
                    <td style={{ padding: '12px 16px', color: '#4b5563' }}>{s.EMAIL}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Live Submission Form Card */}
        <section style={{
          background: '#ffffff',
          border: '1px solid #bbf7d0',
          padding: '24px',
          borderRadius: '14px',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.04)',
          marginBottom: '24px'
        }}>
          <h3 style={{ margin: '0 0 14px', color: '#064e3b', fontSize: '18px' }}>
            Upload New Deliverable <span style={{ fontSize: '13px', color: '#059669', fontWeight: 'normal' }}>(Live INSERT into Oracle)</span>
          </h3>
          <form onSubmit={handleAddSubmission} style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <input
              type="text"
              placeholder="Enter document title (e.g. Chapter 2 - ERD & Architecture)"
              value={docTitle}
              onChange={(e) => setDocTitle(e.target.value)}
              style={{
                flex: 1,
                minWidth: '240px',
                padding: '12px 14px',
                borderRadius: '8px',
                border: '1px solid #86efac',
                fontSize: '14px',
                outline: 'none'
              }}
            />
            <select
              value={fileType}
              onChange={(e) => setFileType(e.target.value)}
              style={{
                padding: '12px 14px',
                borderRadius: '8px',
                border: '1px solid #86efac',
                background: '#f0fdf4',
                color: '#064e3b',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              <option value="PDF">PDF Document</option>
              <option value="DOCX">Word (DOCX)</option>
              <option value="IMAGE">Diagram / Image</option>
            </select>
            <button
              type="submit"
              style={{
                background: '#059669',
                color: '#ffffff',
                border: 'none',
                padding: '12px 22px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '700',
                fontSize: '14px',
                boxShadow: '0 2px 6px rgba(5, 150, 105, 0.3)'
              }}
            >
              + Save to Oracle
            </button>
          </form>
          {statusMsg && (
            <div style={{
              marginTop: '14px',
              background: '#dcfce7',
              color: '#166534',
              padding: '10px 14px',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: '600'
            }}>
              ✓ {statusMsg}
            </div>
          )}
        </section>

        {/* Submissions & Supervisor Feedback Section */}
        <section style={{
          background: '#ffffff',
          border: '1px solid #bbf7d0',
          padding: '24px',
          borderRadius: '14px',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.04)'
        }}>
          <h3 style={{ margin: '0 0 16px', color: '#064e3b', fontSize: '18px' }}>
            Submissions & Supervisor Feedback <span style={{ fontSize: '13px', color: '#059669', fontWeight: 'normal' }}>(SQL LEFT JOIN Query)</span>
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {data.submissions.map((sub) => (
              <div key={sub.SUBMISSION_ID} style={{
                border: '1px solid #d1fae5',
                background: '#f8fafc',
                padding: '16px',
                borderRadius: '10px'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{
                      background: '#065f46',
                      color: '#ffffff',
                      padding: '3px 9px',
                      borderRadius: '6px',
                      fontSize: '11px',
                      fontWeight: '700'
                    }}>
                      {sub.FILE_TYPE}
                    </span>
                    <strong style={{ color: '#111827', fontSize: '15px' }}>{sub.DOC_TITLE}</strong>
                  </div>
                  <span style={{ fontSize: '12px', color: '#6b7280', fontWeight: '600' }}>
                    Submitted: {sub.SUBMITTED_AT}
                  </span>
                </div>
                <p style={{
                  margin: '10px 0 0',
                  padding: '10px 12px',
                  background: sub.FEEDBACK ? '#ecfdf5' : '#fefce8',
                  borderLeft: `4px solid ${sub.FEEDBACK ? '#10b981' : '#eab308'}`,
                  borderRadius: '6px',
                  color: '#1f2937',
                  fontSize: '14px'
                }}>
                  <strong>Supervisor Remarks:</strong> {sub.FEEDBACK || 'Pending supervisor review...'}
                </p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}