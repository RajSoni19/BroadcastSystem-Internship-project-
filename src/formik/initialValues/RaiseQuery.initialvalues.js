/*-------------------Initial values for Raise Query Form---------------*/

export const invalues = (user) => ({
    name: user?.first_name || '',
    email: user?.email || '',
    userId: user?.user_id || '',
    problemType: '',
    priority: '',
    subject: '',
    description: '',
});