
import React from 'react';

const Header = ({ onSearchChange, onScanPress }) => {
	return (
		<header style={styles.container}>
			<div style={styles.left}> 
				<button style={styles.menuButton} aria-label="open menu">
					<svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path d="M3 6h18M3 12h18M3 18h18" stroke="#111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
					</svg>
				</button>
				<div style={styles.brand}>Foundly</div>
			</div>

			<div style={styles.searchWrap}>
				<svg style={styles.searchIcon} width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
					<path d="M21 21l-4.35-4.35" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
					<circle cx="10.5" cy="10.5" r="6" stroke="#666" strokeWidth="2"/>
				</svg>
				<input
					type="search"
					placeholder="Search neighborhood or device"
					onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
					style={styles.searchInput}
					aria-label="Search"
				/>
				<button style={styles.clearButton} aria-label="clear search" onClick={() => onSearchChange && onSearchChange('')}>
					✕
				</button>
			</div>

			<div style={styles.right}>
				<button style={styles.scanButton} onClick={onScanPress} aria-label="scan nearby">
					<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
						<rect x="3" y="3" width="7" height="7" stroke="#fff" strokeWidth="1.5" rx="1"/>
						<rect x="14" y="14" width="7" height="7" stroke="#fff" strokeWidth="1.5" rx="1"/>
						<path d="M21 3v4M3 21v-4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round"/>
					</svg>
				</button>
			</div>
		</header>
	);
};

const styles = {
	container: {
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'space-between',
		padding: '10px 14px',
		background: '#fff',
		borderBottom: '1px solid #eee',
		height: 64,
		boxSizing: 'border-box',
	},
	left: {
		display: 'flex',
		alignItems: 'center',
		gap: 10,
	},
	menuButton: {
		background: 'transparent',
		border: 'none',
		padding: 6,
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'center',
	},
	brand: {
		fontSize: 16,
		fontWeight: 700,
		color: '#111',
	},
	searchWrap: {
		flex: 1,
		margin: '0 12px',
		display: 'flex',
		alignItems: 'center',
		background: '#f5f6f8',
		padding: '6px 10px',
		borderRadius: 10,
		minHeight: 40,
	},
	searchIcon: {
		marginRight: 8,
		flex: '0 0 auto',
	},
	searchInput: {
		border: 'none',
		outline: 'none',
		background: 'transparent',
		flex: 1,
		fontSize: 15,
		color: '#111',
	},
	clearButton: {
		background: 'transparent',
		border: 'none',
		color: '#666',
		padding: '4px 6px',
		fontSize: 14,
	},
	right: {},
	scanButton: {
		background: '#1e88e5',
		border: 'none',
		color: '#fff',
		padding: 10,
		borderRadius: 10,
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'center',
	},
};

export default Header;
