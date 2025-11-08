/**
 * ProfileService - Gestión de perfil de usuario
 */
class ProfileService {
    constructor(authService, userRepository) {
        this.authService = authService;
        this.userRepository = userRepository;
    }

    /**
     * Obtiene datos del perfil actual
     */
    getProfileData() {
        const user = this.authService.getCurrentUser();
        if (!user) return null;

        const loginTime = localStorage.getItem('printconnect_login_time');
        const daysSinceCreation = this.getDaysSince(user.createdAt);

        return {
            name: user.name,
            email: user.email,
            createdAt: user.createdAt,
            daysSinceCreation: daysSinceCreation,
            lastLogin: loginTime ? new Date(parseInt(loginTime)) : null,
            initials: this.getInitials(user.name)
        };
    }

    /**
     * Actualiza el nombre del usuario
     */
    updateName(newName) {
        if (!newName || newName.trim() === '') {
            return {
                success: false,
                message: 'El nombre no puede estar vacío'
            };
        }

        const user = this.authService.getCurrentUser();
        if (!user) {
            return {
                success: false,
                message: 'Debes estar logueado'
            };
        }

        const updated = this.userRepository.updateUser(user.email, { name: newName.trim() });
        
        if (updated) {
            return {
                success: true,
                message: 'Nombre actualizado correctamente'
            };
        }

        return {
            success: false,
            message: 'Error al actualizar el nombre'
        };
    }

    /**
     * Obtiene iniciales del nombre
     */
    getInitials(name) {
        if (!name) return '??';
        
        return name
            .split(' ')
            .map(word => word[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    }

    /**
     * Calcula días desde una fecha
     */
    getDaysSince(date) {
        const now = new Date();
        const created = new Date(date);
        const diff = now - created;
        return Math.floor(diff / (1000 * 60 * 60 * 24));
    }

    /**
     * Elimina la cuenta del usuario actual
     */
    deleteAccount() {
        const user = this.authService.getCurrentUser();
        if (!user) {
            return {
                success: false,
                message: 'No hay usuario logueado'
            };
        }

        const deleted = this.userRepository.deleteUser(user.email);
        
        if (deleted) {
            this.authService.logout();
            return {
                success: true,
                message: 'Cuenta eliminada exitosamente'
            };
        }

        return {
            success: false,
            message: 'Error al eliminar la cuenta'
        };
    }
}